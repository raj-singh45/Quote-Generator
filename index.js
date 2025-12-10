const quotes = [
  "Success begins with self-belief.",
  "Do it for the future you.",
  "Discipline beats motivation.",
  "Small steps create big changes.",
  "Your only limit is you.",
  "Focus on progress, not perfection.",
  "Dream big, work quietly.",
  "Consistency makes you unstoppable.",
  "If you want it, prove it.",
  "No one is coming to save you — work harder.",
  "What you think, you become.",
  "Don't wait for opportunity. Create it.",
  "Be patient. The best things take time.",
  "Work on you, for you.",
  "Hard work hides in silence; success makes the noise.",
  "Struggle today, strength tomorrow.",
  "Start where you are. Use what you have.",
  "Either you control your mind or it controls you.",
  "Choose growth over comfort.",
  "Stay focused. Your time is coming."
];

function generate(){
const text = document.getElementById('quote')
const index = Math.floor(Math.random()*quotes.length) ;
 text.textContent =quotes[index] ;

}
setInterval(generate ,2000)


///2nd project 
const bgColors = [
  "#9B5DE5", // purple vibe
  "#F15BB5", // pop pink
  "#FF9E00", // neon orange
  "#FF5400", // tangy orange
  "#E4C1F9", // cotton candy purple
  "#FFD6E0", // soft blush
  "#FFB3C6", // pastel rose
  "#B8C0FF", // lavender blue (not aqua)
  "#FFC300", // gen-z gold yellow
  "#FF8FAB", // strawberry pastel
  "#C8B6FF", // lilac pastel
  "#FF5D8F", // candy hot pink
  "#FEC8D8", // bubblegum soft pink
  "#DDBDF1", // light violet
  "#F7A9A8", // coral pink
  "#FEC260", // warm sandy yellow
  "#E1AFD1"  // soft violet-pink
];
//  i =1 ;
// function auto(){
//       const body  = document.querySelector('body') ;
//        body.style.backgroundColor = bgColors[i];
//        i++
//        if(i==bgColors.length)
//         i = 0 ; //reset

// }
function auto(){
    const body  = document.querySelector('body') ;
    const index =  Math.floor(Math.random()*bgColors.length) ; 
    body.style.backgroundColor = bgColors[index]; 
}


setInterval(auto, 2000) ;





