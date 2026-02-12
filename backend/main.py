"""
FastAPI Backend for Aruba API Documentation Monitoring
Monitors ONLY Aruba Developer Documentation
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
from datetime import datetime
import sys
import os
from urllib.parse import urlparse

# Add parent directory to path for imports
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import scraper
import diff_checker
from services.storage_service import StorageService

# ==================== FastAPI App ====================

app = FastAPI(
    title="Aruba API Monitoring System",
    description="Tracks Aruba Developer Documentation changes",
    version="2.0.0"
)

storage = StorageService()

# ==================== CORS ====================

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],# Allow all origins for development; restrict in production#
)

# ==================== Aruba Validation ====================

def is_valid_aruba_url(url: str) -> bool:
    """
    Allow only Aruba Developer Documentation URLs
    """
    try:
        parsed = urlparse(url)

        return (
            parsed.scheme in ["http", "https"]
            and "developer.arubanetworks.com" in parsed.netloc
            and "/central/docs" in parsed.path
        )
    except:
        return False


# ==================== Request Models ====================

class MonitorRequest(BaseModel):
    url: str


class DeleteRequest(BaseModel):
    url: str


# ==================== Response Models ====================

class MonitorResponse(BaseModel):
    success: bool
    message: str
    url: str
    is_new_version: bool
    hash: Optional[str] = None
    timestamp: Optional[str] = None


class URLListResponse(BaseModel):
    url: str
    created_at: str
    version_count: int
    latest_hash: Optional[str]
    latest_timestamp: Optional[str]


# ==================== Endpoints ====================

@app.get("/", tags=["Health"])
async def root():
    return {
        "status": "running",
        "message": "Aruba Monitoring API Active",
        "timestamp": datetime.now().isoformat()
    }


# ==================== Monitor Aruba Docs ====================

@app.post("/monitor", response_model=MonitorResponse)
async def monitor_url(request: MonitorRequest):

    url = request.url.strip()

    # 🔥 Aruba Only Validation
    if not is_valid_aruba_url(url):
        raise HTTPException(
            status_code=400,
            detail="Only Aruba Central Documentation URLs are allowed"
        )

    # Fetch Aruba documentation
    content = scraper.fetch_webpage_content(url)

    if not content:
        raise HTTPException(
            status_code=400,
            detail="Failed to fetch Aruba documentation content"
        )

    # Generate content hash
    hash_value = diff_checker.compute_hash(content)

    if not hash_value:
        raise HTTPException(
            status_code=500,
            detail="Hash generation failed"
        )

    # Store Version
    is_new_version = storage.add_or_update_url(url, content, hash_value)

    return MonitorResponse(
        success=True,
        message="New Aruba documentation version stored"
        if is_new_version
        else "No Aruba documentation changes detected",
        url=url,
        is_new_version=is_new_version,
        hash=hash_value,
        timestamp=datetime.now().isoformat()
    )


# ==================== Get All Monitored URLs ====================

@app.get("/urls", response_model=List[URLListResponse])
async def get_urls():
    return storage.get_all_urls()


# ==================== Get Version History ====================

@app.get("/history/{url_path:path}")
async def get_history(url_path: str):

    url = url_path

    history = storage.get_history(url)

    if history is None:
        raise HTTPException(
            status_code=404,
            detail="No monitoring history found"
        )

    return {
        "url": url,
        "history": history,
        "total_versions": len(history)
    }


# ==================== Delete Monitoring ====================

@app.delete("/monitor")
async def delete_monitor(request: DeleteRequest):

    url = request.url.strip()

    if not storage.url_exists(url):
        raise HTTPException(
            status_code=404,
            detail="URL not monitored"
        )

    storage.delete_url(url)

    return {
        "success": True,
        "message": "Monitoring deleted",
        "url": url
    }


# ==================== Stats ====================

@app.get("/stats")
async def get_stats():
    return storage.get_stats()


# ==================== Startup Logs ====================

@app.on_event("startup")
async def startup_event():
    print("✓ Aruba Monitoring API Started")


@app.on_event("shutdown")
async def shutdown_event():
    print("✓ Aruba Monitoring API Stopped")


# ==================== Run Server ====================

if __name__ == "__main__":
    import uvicorn

    uvicorn.run(
        "main:app",
        host="127.0.0.1",
        port=8000,
        reload=True
    )
