# Al Mada Logistics sample website

This is a sample of the Al Mada Logistics website, in Arabic and English. It has three concepts to compare:

- **A. Order sheet:** go down the product list and set how many cases you need.
- **B. Pick your business:** choose your kind of business, such as a restaurant, hotel or shop, and get a suggested list to change and send.
- **C. Just write it:** type your order like a normal message.

The products, pack sizes, suggested lists and pictures are samples, and they'll be replaced later. There are no prices, because customers ask for them on WhatsApp.

To see it, download the files and run the site on your own computer. On this page, click the green **Code** button, then **Download ZIP**, and follow the steps for your computer.

## On a Mac

1. Open your Downloads folder and double-click the ZIP (Safari may have unzipped it already). You'll get a folder called `al-mada-main`.
2. Open Terminal (press Cmd + Space, type "Terminal", press Enter).
3. Paste these two lines and press Enter:

```
cd ~/Downloads/al-mada-main
python3 -m http.server 8000
```

4. Open http://localhost:8000 in your browser and use the buttons at the top to switch between A, B and C.

If your Mac asks to install the command line developer tools, click Install, wait for it to finish, then do step 3 again.

## On Windows

1. Install Python from https://www.python.org/downloads/ if you don't have it.
2. Open your Downloads folder, right-click the ZIP and choose Extract All.
3. Open the extracted folder until you see `index.html`. There may be a second folder with the same name inside the first.
4. Click the address bar at the top of that window, type `cmd` and press Enter. A black window opens.
5. Paste this line there and press Enter:

```
py -m http.server 8000
```

6. Open http://localhost:8000 in your browser and use the buttons at the top to switch between A, B and C.

If Windows Firewall asks about Python, you can click Cancel. The site still opens on your own computer.

## Good to know

- Leave the Terminal or black window open while you look at the site. When you're done, press Ctrl + C there to stop it.
- Double-clicking `index.html` opens the page, but the products won't load. Use the steps above to see them.
- The site opens in Arabic. The English button near the top switches the language, and العربية switches it back.
- There is no WhatsApp number yet, so the WhatsApp buttons show the message instead of sending it. To add the number, put it at the top of `core.js`, between the quotes after `WHATSAPP=`.
- The products are in `products.csv`, which opens in Excel. Save it as CSV UTF-8 so the Arabic stays readable.
- If you get an error that the address or port is already in use, change 8000 to 8001 in both the command and the web address.
- After you change a file, refresh the page to see it.
- The photos are free-to-use ones from Flickr, and the truck and box pictures are computer-made. Keep the photo credits at the bottom of the pages for as long as the photos are there.
