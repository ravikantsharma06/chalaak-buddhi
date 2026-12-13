CHALAAK BUDDHI - Multi-device (host + 2 contestants)

Kaise chalayein
1. Ye poora folder kisi bhi static hosting par daalein taaki sab devices ek link khol sakein:
   - Netlify Drop (app.netlify.com/drop): folder drag-drop karein, link mil jayega. ya GitHub Pages.
   - ya same WiFi par laptop se: python -m http.server 8000, phir sab http://<laptop-ip>:8000 kholen.
2. Host: naam daal kar "Create Room". 4-letter code milega.
3. Contestants: apne device par wahi link kholein, naam + code + seat (Player 1/2) chunke "Join Room".
4. Dono juda hone par Host "Start Game" dabata hai.
5. Har contestant apni screen par answer chun kar LOCK karta hai. Host dono lock hone par "Reveal" dabata hai.

Notes
- Sab devices ko internet chahiye (PeerJS signalling + fonts). Game data devices ke beech seedha jata hai.
- Host ka tab khula rehna chahiye. Host refresh kare to room khatam, naya code banega.
- Contestant ka connection toot jaye to "Reconnect" dabayein (wahi naam/code/seat).
- Har game mein questions random chune jate hain (script.js ke BANK mein apne questions bhi jod sakte hain). Host device par yaad rehta hai kaun se aa chuke, jab tak bank khatam na ho repeat nahi hote.
- Sahi jawab sirf host ko bheja jata hai ("Show Answer Key" button se). Reveal tak contestants ke device par nahi aata.
