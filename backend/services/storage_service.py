"""
In-memory storage service for monitoring URL versions and history.
"""

from typing import Dict, List, Optional
from datetime import datetime


class VersionEntry:
    """Represents a single version of monitored content."""
    
    def __init__(self, content: str, hash_value: str, timestamp: Optional[datetime] = None):
        self.content = content
        self.hash = hash_value
        self.timestamp = timestamp or datetime.now()
    
    def to_dict(self):
        """Convert to dictionary for JSON serialization."""
        return {
            "content": self.content[:500] + "..." if len(self.content) > 500 else self.content,
            "hash": self.hash,
            "timestamp": self.timestamp.isoformat()
        }


class MonitoredURL:
    """Represents a monitored URL with its version history."""
    
    def __init__(self, url: str):
        self.url = url
        self.history: List[VersionEntry] = []
        self.created_at = datetime.now()
    
    def add_version(self, content: str, hash_value: str):
        """Add a new version to history."""
        version = VersionEntry(content, hash_value)
        self.history.append(version)
    
    def get_latest_hash(self) -> Optional[str]:
        """Get the hash of the latest version."""
        if self.history:
            return self.history[-1].hash
        return None
    
    def get_latest_content(self) -> Optional[str]:
        """Get the latest content."""
        if self.history:
            return self.history[-1].content
        return None
    
    def to_dict(self):
        """Convert to dictionary for JSON serialization."""
        return {
            "url": self.url,
            "created_at": self.created_at.isoformat(),
            "version_count": len(self.history),
            "latest_hash": self.get_latest_hash(),
            "history": [v.to_dict() for v in self.history]
        }


class StorageService:
    """In-memory storage service for URL monitoring."""
    
    def __init__(self):
        self.urls: Dict[str, MonitoredURL] = {}
    
    def add_or_update_url(self, url: str, content: str, hash_value: str) -> bool:
        """
        Add a new URL or update existing URL with new content.
        
        Args:
            url: The URL being monitored
            content: The fetched content
            hash_value: SHA256 hash of the content
            
        Returns:
            True if new version was added, False if it's a duplicate
        """
        if url not in self.urls:
            # New URL
            monitored = MonitoredURL(url)
            monitored.add_version(content, hash_value)
            self.urls[url] = monitored
            return True
        else:
            # Existing URL
            monitored = self.urls[url]
            latest_hash = monitored.get_latest_hash()
            
            if latest_hash != hash_value:
                # Content changed
                monitored.add_version(content, hash_value)
                return True
            else:
                # No change
                return False
    
    def get_url(self, url: str) -> Optional[MonitoredURL]:
        """Get a monitored URL."""
        return self.urls.get(url)
    
    def get_all_urls(self) -> List[Dict]:
        """Get all monitored URLs with summary info."""
        result = []
        for url, monitored in self.urls.items():
            result.append({
                "url": url,
                "created_at": monitored.created_at.isoformat(),
                "version_count": len(monitored.history),
                "latest_hash": monitored.get_latest_hash(),
                "latest_timestamp": monitored.history[-1].timestamp.isoformat() if monitored.history else None
            })
        return result
    
    def get_history(self, url: str) -> Optional[List[Dict]]:
        """Get version history for a specific URL."""
        if url not in self.urls:
            return None
        
        monitored = self.urls[url]
        return [v.to_dict() for v in monitored.history]
    
    def delete_url(self, url: str) -> bool:
        """
        Delete a monitored URL and its history.
        
        Args:
            url: The URL to delete
            
        Returns:
            True if deleted, False if URL didn't exist
        """
        if url in self.urls:
            del self.urls[url]
            return True
        return False
    
    def url_exists(self, url: str) -> bool:
        """Check if a URL is being monitored."""
        return url in self.urls
    
    def get_stats(self) -> Dict:
        """Get overall statistics."""
        total_urls = len(self.urls)
        total_versions = sum(len(m.history) for m in self.urls.values())
        
        return {
            "total_monitored_urls": total_urls,
            "total_versions": total_versions,
            "average_versions_per_url": total_versions / total_urls if total_urls > 0 else 0
        }
