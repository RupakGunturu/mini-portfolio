from playwright.sync_api import sync_playwright

def verify():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width": 1280, "height": 800})

        # Wait for the server to be ready and go to the home page
        page.goto("http://localhost:3000/")

        # Wait for animations to complete (~0.25s delay + timings)
        page.wait_for_timeout(2000)

        page.screenshot(path="verification.png")
        print("Screenshot saved to verification.png")
        browser.close()

if __name__ == "__main__":
    verify()
