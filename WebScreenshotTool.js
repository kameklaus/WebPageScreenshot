// ==UserScript==
// @name         Webpage Screenshot Utility
// @namespace    http://tampermonkey.net/
// @version      1.2
// @author       You
// @match        *://*/*
// @require      https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    // Create a container for the buttons
    const uiContainer = document.createElement('div');
    uiContainer.style.position = 'fixed';
    uiContainer.style.bottom = '20px';
    uiContainer.style.right = '20px';
    uiContainer.style.zIndex = '9999999'; // High z-index to ensure it stays on top
    uiContainer.style.display = 'flex';
    uiContainer.style.flexDirection = 'column';
    uiContainer.style.gap = '8px';

    // Define common styles for both buttons
    const buttonStyle = `
        padding: 8px 12px;
        background-color: #2c3e50;
        color: #ffffff;
        border: 1px solid #1a252f;
        border-radius: 4px;
        cursor: pointer;
        font-family: Arial, sans-serif;
        font-size: 12px;
        font-weight: bold;
        box-shadow: 0 4px 6px rgba(0,0,0,0.3);
        transition: background-color 0.2s;
    `;

    // Create the "Visible Page" button
    const btnVisible = document.createElement('button');
    btnVisible.innerText = 'Capture Visible';
    btnVisible.style.cssText = buttonStyle;

    // Create the "Full Page" button
    const btnFull = document.createElement('button');
    btnFull.innerText = 'Capture Full Page';
    btnFull.style.cssText = buttonStyle;

    // Add hover effects
    const addHoverEffect = (btn) => {
        btn.addEventListener('mouseenter', () => btn.style.backgroundColor = '#34495e');
        btn.addEventListener('mouseleave', () => btn.style.backgroundColor = '#2c3e50');
    };
    addHoverEffect(btnVisible);
    addHoverEffect(btnFull);

    // Append buttons to the container and the container to the document body
    uiContainer.appendChild(btnVisible);
    uiContainer.appendChild(btnFull);
    document.body.appendChild(uiContainer);

    // Function to trigger the download of the canvas as a PNG image
    const downloadScreenshot = (canvas, filename) => {
        const link = document.createElement('a');
        link.download = filename;
        link.href = canvas.toDataURL('image/png');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    // Event listener for capturing only the currently visible area
    btnVisible.addEventListener('click', async () => {
        const originalText = btnVisible.innerText;
        btnVisible.innerText = 'Processing...';
        
        // Hide the UI container so it doesn't appear in the screenshot
        uiContainer.style.display = 'none';

        try {
            const canvas = await html2canvas(document.body, {
                x: window.scrollX,
                y: window.scrollY,
                width: window.innerWidth,
                height: window.innerHeight,
                useCORS: true // Allows loading cross-origin images (if the server permits)
            });
            downloadScreenshot(canvas, 'visible_page_screenshot.png');
        } catch (error) {
            console.error('Error generating visible page screenshot:', error);
            alert('Failed to capture the screen. Check console for details.');
        } finally {
            // Restore UI container and button text
            uiContainer.style.display = 'flex';
            btnVisible.innerText = originalText;
        }
    });

    // Event listener for capturing the entire webpage (from top to bottom)
    btnFull.addEventListener('click', async () => {
        const originalText = btnFull.innerText;
        btnFull.innerText = 'Processing...';
        
        // Hide the UI container so it doesn't appear in the screenshot
        uiContainer.style.display = 'none';

        try {
            const canvas = await html2canvas(document.body, {
                useCORS: true // Allows loading cross-origin images
            });
            downloadScreenshot(canvas, 'full_page_screenshot.png');
        } catch (error) {
            console.error('Error generating full page screenshot:', error);
            alert('Failed to capture the screen. Check console for details.');
        } finally {
            // Restore UI container and button text
            uiContainer.style.display = 'flex';
            btnFull.innerText = originalText;
        }
    });

})();