"""
Diff detection service using SHA256 hashing.
"""

import hashlib
from typing import Tuple


def compute_hash(content: str) -> str:
    """
    Compute SHA256 hash of content.
    
    Args:
        content: Text content to hash
        
    Returns:
        SHA256 hash as hexadecimal string
    """
    try:
        if not content:
            return ""
        
        hash_object = hashlib.sha256(content.encode('utf-8'))
        return hash_object.hexdigest()
    except Exception as e:
        print(f"Error computing hash: {str(e)}")
        return ""


def detect_change(current_hash: str, previous_hash: str) -> bool:
    """
    Detect if content has changed by comparing hashes.
    
    Args:
        current_hash: SHA256 hash of current content
        previous_hash: SHA256 hash of previous content
        
    Returns:
        True if content changed, False otherwise
    """
    if not current_hash or not previous_hash:
        return True
    
    return current_hash != previous_hash


def compare_hashes(hash1: str, hash2: str) -> Tuple[bool, str, str]:
    """
    Compare two hashes and provide change status.
    
    Args:
        hash1: First hash
        hash2: Second hash
        
    Returns:
        Tuple of (changed: bool, hash1, hash2)
    """
    changed = hash1 != hash2
    return changed, hash1, hash2
