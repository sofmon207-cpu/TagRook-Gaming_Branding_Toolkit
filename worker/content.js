export const tools={
 'gamertag-generator':{
 name:'Gamertag generator',title:'Free Gamertag Generator for Gaming Usernames',
 desc:'Generate short gaming usernames from a keyword. Filter by platform, length and style, remix a single result and try your pick on a logo.',
 heading:'A gamertag that works in voice chat',
 example:'Try “Ember” with an eight-character limit. EmberFox fits. EmberRift needs nine. If a teammate hears “EmberFox” once, can they spell it without asking where the numbers go?',
 steps:[
 ['Pick a sound first','Enter a short word you like, or leave the keyword blank. Choose Invented for a new sound or Compound for two recognizable parts. If the end of your keyword disappears, raise the character limit before you generate again.'],
 ['Keep a shortlist','Save two or three names with the heart button. Remix replaces only one result. Try saying “Cover me, EmberFox” out loud. Two names can look different on a scoreboard and still sound identical through a headset.'],
 ['Check the small version','Use in kit puts the name on a logo. Preview it on a phone. If the letters turn into a stripe, try the shorter name before shrinking the type. Check the actual account signup screen for availability. TagRook does not reserve names or query platform accounts.']],
 next:'gaming-logo-maker',faq:['Where did my favorite names go?','Open Saved in the same browser profile. Favorites are stored locally. Copy any names you want to take to a different device.']
 },
 'clan-name-generator':{
 name:'Clan name generator',title:'Free Clan Name Generator with 2–4 Letter Tags',
 desc:'Find a gaming clan name and matching two, three or four character tag. Compare one-word names, squad names and longer esports team names.',
 heading:'Test your clan tag on the whole roster',
 example:'For Harbor Night Watch, try HNW. Put it in front of your longest player name first. [HNW] QuietHarbor is easier to scan than a full team name repeated down the scoreboard.',
 steps:[
 ['Start with a shared detail','Ask the squad for one landmark, running joke or play style. Try it as the keyword with the Two words format. Switch to Three words when you want a tag built from initials.'],
 ['Read the tag separately','Set a length of two, three or four characters. Read the tag on its own to catch accidental words. Check whether the game counts brackets or spaces toward its limit. Select the bracketed tag to copy just the letters.'],
 ['Divide the jobs','Use the short tag on an avatar and the full team name on a banner. Save a copy of the kit before experimenting with a shorter display name because the editors share a draft. Search the name in your league and on your social platforms before committing.']],
 next:'gaming-banner-maker',faq:['Why do some tags include letters from inside a word?','When initials alone are too short, the generator draws more letters from the name. Try a three-word name for a three-initial tag.']
 },
 'gaming-logo-maker':{
 name:'Gaming logo maker',title:'Free Gaming Logo Maker with Mascots and PNG Export',
 desc:'Make a gaming logo with a custom mascot, nameplate and team colors. Upload your artwork, remove a plain background and export a 1024 × 1024 PNG.',
 heading:'Make a logo that survives a circular crop',
 example:'A long name can look great at 1024 pixels and disappear in a chat list. Try the same crest twice, once with the full name and once with a three-letter tag. Compare them at phone size.',
 steps:[
 ['Set the silhouette','Choose a mascot with a recognizable outline. For a circular profile image, keep ears, horns and lettering inside the circle. In Style, choose Clear for a transparent area around the artwork. A solid background in the uploaded file still needs to be removed separately.'],
 ['Clean up your own logo','In Logo, upload a PNG, JPG or WebP. Remove background works best with a solid edge color. Raise edge tolerance slowly. If highlights disappear from the mascot, lower it or restore the original. Use a transparent PNG for complex edges such as hair or smoke.'],
 ['Check the nameplate','Select Name in the layer menu to move the nameplate independently. Use a dark plate behind light text on a bright landscape. Open How it will look and compare the avatar beside the channel name before exporting.']],
 next:'gaming-banner-maker',faq:['How do I export a mascot without text?','Clear Brand name and Logo tagline, hide social handles, then center the Logo layer. Choose Clear for the logo background and download the PNG.']
 },
 'gaming-banner-maker':{
 name:'Gaming banner maker',title:'Free Gaming Banner Maker for YouTube, Twitch, Discord & Kick',
 desc:'Design gaming banners with your logo, gamertag and social handles. Drag each layer, check the YouTube safe area and preview phone and desktop crops.',
 heading:'Keep the important parts inside the crop',
 example:'Place a mascot to the left of the name, then treat those two pieces as a single visual group. If the name feels off-center, compare the empty space outside the whole group instead of centering the word alone.',
 steps:[
 ['Choose the destination first','TagRook exports YouTube at 2560 × 1440, Twitch at 1200 × 480, Discord at 960 × 540 and Kick at 1920 × 480. Each format remembers its own layer positions. Changing platforms can bring back a layout you edited earlier.'],
 ['Protect the phone view','Choose YouTube and select Show safe area. Keep the face, name and most important handle inside the guide. Let the landscape extend to the edges. Use How it will look to compare Desktop and Phone. The preview is approximate, so check the platform’s own crop before publishing.'],
 ['Remove the least useful detail','If five handles are too small, keep the one viewers should visit next. Drag a handle to move it. Pull a corner to resize it. Use the arrow keys for fine positioning after selecting a layer. Reset layer only affects the selected item.']],
 next:'twitch-panel-maker',faq:['Why does Instagram show no channel banner?','The Instagram mockup shows the profile picture and bio. It is a way to check the logo alongside your handle, rather than a banner export format.']
 },
 'twitch-panel-maker':{
 name:'Twitch panel maker',title:'Free Twitch Panel Maker with PNG and ZIP Downloads',
 desc:'Build a matching set of Twitch panels for About, Rules, Schedule and more. Change icons, fonts and height, then download individual PNGs or a ZIP.',
 heading:'Give each Twitch panel one clear job',
 example:'Try “About, Schedule, Rules, Discord, Gear, Support” as your label list. It answers who you are, when to watch and where to join before asking a new viewer for support.',
 steps:[
 ['Write the longest label first','Enter up to ten labels separated by commas. Use the longest label to choose a readable font size. For example, shorten “Community Guidelines” to “Rules” before squeezing every title into a narrower font.'],
 ['Use one visual rhythm','Choose a consistent icon position and frame. Select By label for different symbols or Logo for one mascot throughout. The exports are 320 pixels wide. Compare heights of 72, 96, 120 and 160 pixels to see how much space the artwork takes up.'],
 ['Check the set in context','Preview the Twitch profile to compare your first panels with your banner. Select a panel for a single PNG or download the whole ZIP. Extract it before uploading each panel. Add destination links and readable descriptions in Twitch so viewers can follow them.']],
 next:'gaming-logo-maker',faq:['How do I change just one panel?','Save a project copy first. Edit the label or style, then click only the panel you need to download. Reopen the saved copy to restore the rest of your design.']
 }
}
export const articles={
 about:['About TagRook','How the free tools share your gaming name, mascot and colors across a channel kit.',
 [['What you can make','TagRook is a free browser studio for players, streamers and teams. Start with a gamertag or a clan name, design a mascot logo, then reuse it in a channel banner and Twitch panels. You can also open Brand sets to compare four starting points at once.'],
 ['How projects work','The tools share one working draft in this browser. Changing a team color can update several designs at once. Save a named copy before trying a different direction. Download the finished kit if you need files on another device.'],
 ['What the previews show','The previews put your own artwork into sample channel layouts. They do not connect to your social accounts, check account availability or publish your work. Always check a final upload in the platform’s own editor.']]],
 help:['Help and support','Troubleshoot missing drafts, transparent logos, downloads and banner crops in TagRook.',
 [['A saved project is missing','Check the same device, website address, browser profile and sign-in state you used when saving. Private browsing can discard data when the window closes. Projects are stored locally and cannot be recovered from a central account.'],
 ['The PNG still has a background','Check both the artwork and the canvas. In the logo maker, set Logo background to Clear. If the imported file has a white rectangle, use Remove background on the Logo tab. A viewer may still display transparent areas on white. Try placing the PNG over a dark background.'],
 ['My file will not download','For the panel maker, add at least one label. If a project references a missing upload, select the original file again. Allow downloads for this site in your browser settings. The complete kit downloads as a ZIP archive.'],
 ['I need to report a problem','Include the tool name, your browser and the steps that caused the problem. Leave out passwords, payment details, private images and account information.']]],
 privacy:['Privacy policy','What TagRook stores on your device, how your uploads are handled and how to clear a project.',
 [['Your artwork and drafts','The editor processes uploaded images in the browser. It uses local storage and IndexedDB for your designs, favorites, name history, recent brand sets, edits and uploads. TagRook does not send your artwork to an image-processing service. Other people using your browser profile may be able to access this data.'],
 ['Hosting and accounts','The hosting service processes web requests and may use cookies, IP addresses and browser information to deliver and protect the site. If the host provides a signed-in identity, TagRook uses a site-specific reference to separate local work. The tools are free and do not require billing information. Previous private test records for credit use and plan interest may remain in the site database. No new credit records are created.'],
 ['Advertising','This version does not load advertising or analytics scripts. If advertising is enabled, this page will be updated with the providers, data uses and consent options before ads are served.'],
 ['Your controls','Download any artwork you want to keep, then choose Local storage & privacy in the studio footer and select Clear data. This removes work from the current browser profile for the current identity. Clearing all site data in the browser removes other local copies under the same site address.']]],
 terms:['Terms of use','Rules for using the free gaming tools, uploading artwork and sharing your designs.',
 [['Using the studio','The five tools, brand sets and downloads are free. There are no paid plans or automatic renewals. Use the tools lawfully and do not interfere with the service or other visitors.'],
 ['Names and artwork','Upload only artwork you have permission to use. Templates and suggestions can be reused by other visitors. We cannot guarantee exclusive rights, username availability or trademark clearance. Check any third-party rights before using your final design.'],
 ['Previews and backups','Platform names and symbols identify destinations. TagRook is independent of those platforms. Layouts and crops are approximate. Keep downloaded copies of important work because local browser data can be lost.']]]
}
