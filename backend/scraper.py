import requests
from bs4 import BeautifulSoup


# ✅ Validate URL
def validate_url(url: str) -> bool:
    return url.startswith("http://") or url.startswith("https://")


# ✅ Fetch Aruba / Website Content
def fetch_webpage_content(url: str):

    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"
    }

    try:
        response = requests.get(url, headers=headers, timeout=10)

        # If request fails
        if response.status_code != 200:
            print(f"Failed to fetch page. Status Code: {response.status_code}")
            return None

        soup = BeautifulSoup(response.text, "html.parser")

        # Remove unwanted tags
        for tag in soup(["script", "style", "nav", "footer"]):
            tag.decompose()

        # Extract clean text
        content = soup.get_text(separator=" ", strip=True)

        # Prevent empty content
        if not content:
            return None

        return content

    except Exception as e:
        print("Scraper Error:", e)
        return None
