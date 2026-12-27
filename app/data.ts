export const cats=['Power Tools','Hand Tools','Electrical','Lighting','Plumbing','Electronics','Painting','Garden','Building Materials','Fasteners','Safety','Other']
export const areas='Agalawatta|Bandaragama|Beruwala|Bulathsinhala|Dodangoda|Horana|Ingiriya|Kalutara|Madurawala|Mathugama|Millaniya|Palindanuwara|Panadura|Walallawita|Aluthgama|Baduraliya|Dharga Town|Lathpandura|Maggona|Payagala|Wadduwa|Waskaduwa'.split('|').sort()
export const trades=['Carpentry • වඩු වැඩ','Masonry • මේසන් වැඩ','Plumbing • බට වැඩ','Electrical • විදුලි වැඩ','Land clearing • ඉඩම් වැඩ','Painting • පින්තාරු','Welding • වෙල්ඩින්','Tiling • ටයිල් වැඩ','Roofing • වහල වැඩ','Electronic repairs • අලුත්වැඩියා','Gardening • ගෙවතු වැඩ']
export const districts='Kalutara Ampara Anuradhapura Badulla Batticaloa Colombo Galle Gampaha Hambantota Jaffna Kandy Kegalle Kilinochchi Kurunegala Mannar Matale Matara Monaragala Mullaitivu Nuwara-Eliya Polonnaruwa Puttalam Ratnapura Trincomalee Vavuniya'.split(' ')
export const seed={fb:'',tt:'',people:[],items:[
'0|Cordless Drill Kit|12990|battery screwdriver machine drill bit ඩ්‍රිල්',
'0|Angle Grinder 115 mm|8750|cutting disc grinder ග්‍රයින්ඩර්',
'1|Claw Hammer 16 oz|1650|wood nails මිටිය mitiya',
'1|Retractable Tape 5 m|790|measurement ruler මිනුම්',
'2|Red Cable Coil 100 m|12900|wire wiring වයර්',
'2|13A Switched Socket|980|plug wiring ප්ලග්',
'3|LED Bulb 12W|550|light lamp bulb බල්බ්',
'3|Outdoor Floodlight 30W|2950|light LED garden',
'4|PVC Elbow 25 mm|95|pipe water bata බට',
'4|Chrome Basin Tap|2290|faucet sink කරාම',
'5|Digital Multimeter|1950|tester voltage meter',
'5|UNO Development Board|3200|arduino microcontroller robotics',
'6|Paint Roller 9 inch|850|wall paint රෝලර්',
'6|Flat Paint Brush 2 inch|450|brush paint තීන්ත',
'7|Pruning Shears|1550|garden scissors secateurs',
'7|Garden Hose 15 m|2890|water pipe hose බට'
].map((r,i)=>{let [c,name,price,keys]=r.split('|');return {id:'p'+i,name,price:+price,keys,cat:cats[+c],stock:10,img:'/'+i+'.webp',sample:true,desc:''}})}
