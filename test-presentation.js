const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 }
  });
  const page = await context.newPage();

  // Load the presentation
  await page.goto(`file://${__dirname}/docs/presentation/avato-market-and-competitive-analysis.html`);
  
  // Wait for the loading screen to disappear
  await page.waitForTimeout(3000);
  
  // Test each slide
  for (let i = 1; i <= 8; i++) {
    console.log(`Testing slide ${i}...`);
    
    // Take screenshot of current slide
    await page.screenshot({ 
      path: `slide-${i}.png`,
      fullPage: false 
    });
    
    // Check if navigation buttons are visible and not overlapping content
    const navControls = await page.$('.nav-controls');
    const contentPanel = await page.$('.content-panel.active');
    
    if (navControls && contentPanel) {
      const navBox = await navControls.boundingBox();
      const contentBox = await contentPanel.boundingBox();
      
      // Check if navigation overlaps with content
      if (navBox && contentBox) {
        const overlaps = !(navBox.x >= contentBox.x + contentBox.width ||
                          navBox.x + navBox.width <= contentBox.x ||
                          navBox.y >= contentBox.y + contentBox.height ||
                          navBox.y + navBox.height <= contentBox.y);
        
        if (overlaps) {
          console.log(`WARNING: Navigation overlaps with content on slide ${i}`);
        } else {
          console.log(`✓ Slide ${i} layout is good`);
        }
      }
    }
    
    // Move to next slide if not the last one
    if (i < 8) {
      await page.keyboard.press('ArrowRight');
      await page.waitForTimeout(1000); // Wait for animation
    }
  }
  
  console.log('\nTest complete! Check the screenshot files.');
  
  // Keep browser open for manual inspection
  await page.waitForTimeout(60000);
  await browser.close();
})();