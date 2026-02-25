from playwright.sync_api import sync_playwright, Page, expect
import time

def verify_pages():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(viewport={"width": 1440, "height": 900})
        page = context.new_page()

        # Base URL
        base_url = "http://localhost:3000"

        # 1. Landing Page
        print("Checking Landing Page...")
        page.goto(base_url)
        # Wait for hydration
        try:
            page.wait_for_selector("text=DealFlow UAE", state="visible", timeout=10000)
        except:
            print("Landing page load failed or timed out")
        time.sleep(2) # Extra wait for images/fonts
        page.screenshot(path="verification/landing.png", full_page=True)

        # 2. Deals Grid
        print("Checking Deals Grid...")
        page.goto(f"{base_url}/deals")
        try:
            page.wait_for_selector("text=Investment Opportunities", state="visible", timeout=10000)
        except:
            print("Deals page load failed or timed out")
        time.sleep(2)
        page.screenshot(path="verification/deals_grid.png", full_page=True)

        # 3. Deal Detail (Overview)
        print("Checking Deal Detail...")
        page.goto(f"{base_url}/deals/1")
        try:
            page.wait_for_selector("text=Project Falcon", state="visible", timeout=10000)
        except:
            print("Deal Detail page load failed or timed out")
        time.sleep(2)
        page.screenshot(path="verification/deal_detail.png", full_page=True)

        # 4. Deal Financials
        print("Checking Deal Financials...")
        page.goto(f"{base_url}/deals/1/financials")
        try:
            page.wait_for_selector("text=Revenue & Growth Forecast", state="visible", timeout=10000)
        except:
            print("Deal Financials page load failed or timed out")
        time.sleep(2)
        page.screenshot(path="verification/deal_financials.png", full_page=True)

        # 5. Insights
        print("Checking Insights...")
        page.goto(f"{base_url}/insights")
        try:
            page.wait_for_selector("text=Market Intelligence", state="visible", timeout=10000)
        except:
            print("Insights page load failed or timed out")
        time.sleep(2)
        page.screenshot(path="verification/insights.png", full_page=True)

        # 6. Admin
        print("Checking Admin...")
        page.goto(f"{base_url}/admin")
        try:
            page.wait_for_selector("text=Curator Admin", state="visible", timeout=10000)
        except:
            print("Admin page load failed or timed out")
        time.sleep(2)
        page.screenshot(path="verification/admin.png", full_page=True)

        browser.close()

if __name__ == "__main__":
    verify_pages()
