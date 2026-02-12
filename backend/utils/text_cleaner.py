"""
Text cleaning utility to remove noise from scraped content.
"""

import re
from typing import Optional


def clean_text(html_content: str) -> Optional[str]:
    """
    Clean HTML content and extract readable text.
    
    Args:
        html_content: Raw HTML content from webpage
        
    Returns:
        Cleaned text or None if cleaning fails
    """
    try:
        # Remove script and style elements
        content = re.sub(r'<script[^>]*>.*?</script>', '', html_content, flags=re.DOTALL)
        content = re.sub(r'<style[^>]*>.*?</style>', '', content, flags=re.DOTALL)
        
        # Remove HTML tags
        content = re.sub(r'<[^>]+>', '', content)
        
        # Decode HTML entities
        content = content.replace('&nbsp;', ' ')
        content = content.replace('&amp;', '&')
        content = content.replace('&lt;', '<')
        content = content.replace('&gt;', '>')
        content = content.replace('&quot;', '"')
        content = content.replace('&#39;', "'")
        
        # Remove multiple spaces and newlines
        content = re.sub(r'\s+', ' ', content)
        
        # Strip leading and trailing whitespace
        content = content.strip()
        
        # Return None if content is empty after cleaning
        if not content or len(content) < 10:
            return None
            
        return content
        
    except Exception as e:
        print(f"Error cleaning text: {str(e)}")
        return None


def normalize_text(text: str) -> str:
    """
    Normalize text for comparison (lowercase, remove extra spaces).
    
    Args:
        text: Text to normalize
        
    Returns:
        Normalized text
    """
    text = text.lower()
    text = re.sub(r'\s+', ' ', text).strip()
    return text
