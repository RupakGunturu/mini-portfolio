from playwright.sync_api import sync_playwright

def verify_dock(page):
    print("Navigating to localhost:3000")
    page.goto("http://localhost:3000")

    print("Waiting for Dock...")
    # The dock has role 'toolbar' and aria-label 'Application dock'
    dock = page.get_by_role("toolbar", name="Application dock")
    dock.wait_for()

    print("Taking initial screenshot...")
    page.screenshot(path="verification_initial.png")

    print("Hovering over 'About' item...")
    # The items are links.
    item = page.locator("a[href='/about']").first
    item.hover()

    print("Waiting for animation...")
    page.wait_for_timeout(500)

    print("Taking hover screenshot...")
    page.screenshot(path="verification_hover.png")

if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        try:
            verify_dock(page)
        except Exception as e:
            print(f"Error: {e}")
        finally:
            browser.close()
