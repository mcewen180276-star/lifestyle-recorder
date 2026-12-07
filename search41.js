// Generic estimates per 100 g, not verified product labels.
const generic41=`Frozen oven chips|150|2.5|24|5|3|150|portion
Frozen straight-cut chips|155|2.5|25|5|3|150|portion
Frozen chunky chips|145|2.5|24|4|3|150|portion
Frozen crinkle-cut chips|160|2.5|25|5.5|3|150|portion
Oven chips cooked|190|3|30|6|3|150|portion
Air-fried frozen chips cooked|185|3|30|5|3|150|portion
Deep-fried takeaway chips|300|4|40|14|4|200|portion
Frozen sweet potato fries|165|2|25|6|3|150|portion
Frozen hash browns|180|2|23|9|2|60|piece
Roast potatoes cooked|160|3|24|6|3|150|portion
Mashed potato with milk and butter|110|2|15|5|2|150|portion
Jacket potato baked|93|2.5|21|0.2|2|200|potato
Scrambled eggs with milk|150|10|2|11|0|100|portion
Fried egg|190|13|1|15|0|55|egg
Poached egg|145|13|1|10|0|50|egg
Beef mince 5% fat raw|137|21|0|5|0|125|portion
Beef mince 15% fat raw|215|19|0|15|0|125|portion
Pork mince raw|220|18|0|16|0|125|portion
Pork sausage cooked|300|15|8|23|0|60|sausage
Lorne square sausage cooked|290|15|12|21|0|70|slice
Black pudding cooked|300|14|20|19|2|50|slice
Haggis cooked|260|11|18|17|3|125|portion
Chicken nuggets cooked|250|15|18|14|1|20|nugget
Fish fingers cooked|220|12|20|10|1|30|finger
Battered haddock fried|240|15|18|12|1|150|fillet
Breaded chicken cooked|230|19|17|9|1|120|fillet
White morning roll|270|9|52|3|2|65|roll
Wholemeal roll|250|10|43|4|6|65|roll
Soft flour tortilla wrap|310|8|52|8|3|60|wrap
Crumpet|180|6|35|1|2|55|crumpet
English muffin|230|8|44|2|3|65|muffin
Potato scone|220|4|40|5|2|40|scone
Spaghetti bolognese prepared|140|8|17|5|2|350|meal
Lasagne prepared|155|8|15|7|1|350|meal
Macaroni cheese prepared|170|7|20|7|1|350|meal
Chicken tikka masala prepared|150|10|6|10|1|300|portion
Chicken curry prepared|135|12|5|7|1|300|portion
Chilli con carne prepared|120|9|10|5|3|300|portion
Cottage pie prepared|120|7|13|5|2|350|meal
Shepherds pie prepared|145|8|12|7|2|350|meal
Cheese tomato pizza cooked|250|11|30|10|2|110|slice
Pepperoni pizza cooked|285|12|30|13|2|110|slice
Sausage roll|330|10|27|21|1|100|roll
Steak pie|290|12|24|16|1|180|pie
Scotch pie|300|10|28|17|1|150|pie
Doner kebab meat|250|16|5|19|0|150|portion
Chicken chow mein|150|9|19|5|2|350|meal
Egg fried rice|170|5|25|6|1|180|portion
Prawn crackers|500|4|65|25|1|20|portion
Frozen mixed vegetables cooked|65|3|11|0.5|4|80|portion
Frozen garden peas cooked|80|5|12|0.5|5|80|portion
Frozen sweetcorn cooked|90|3|17|1.5|3|80|portion
Tinned chopped tomatoes|22|1|4|0.2|1|100|portion
Tinned spaghetti in tomato sauce|75|2.5|14|1|1|200|portion
Tomato soup prepared|45|1|7|1.5|1|250|bowl
Chicken soup prepared|55|4|5|2|1|250|bowl
Lentil soup prepared|65|4|9|1.5|3|250|bowl
Gravy prepared|35|1|5|1|0|50|serving
Salad cream|300|1|15|26|0|15|tablespoon
Brown sauce|120|1|28|0.5|1|15|tablespoon
Digestive biscuit|480|7|65|21|4|15|biscuit
Rich tea biscuit|440|7|72|14|2|9|biscuit
Chocolate digestive biscuit|500|6|63|25|3|17|biscuit
Potato crisps|530|6|52|33|4|25|bag
Tortilla chips|490|7|62|24|5|30|portion
Vanilla ice cream|205|4|24|11|0|65|scoop
Rice pudding|110|3|18|3|0|150|pot
Custard prepared|100|3|15|3|0|100|portion
Fruit yoghurt|95|4|15|2|0|125|pot
Baked cheesecake|320|6|28|21|1|100|slice
Chocolate cake|390|5|50|19|2|80|slice
Porridge made with milk|90|4|12|3|1|250|bowl
Wheat breakfast biscuits|360|12|69|2|10|19|biscuit
Granola|450|10|60|19|7|45|portion
Muesli|370|10|65|7|8|45|portion`.split('\n').map(r=>{let [name,kcal,protein,carbs,fat,fibre,g,unit]=r.split('|');return {name,kcal:+kcal,protein:+protein,carbs:+carbs,fat:+fat,fibre:+fibre,serving_quantity:+g,serving_size:unit+' (est.)',generic41:true}});
const aliases41={'fries':'chips','french fries':'chips','tatties':'potato','potatoes':'potato','spag bol':'spaghetti bolognese','spag bog':'spaghetti bolognese','yoghurt':'yogurt','ground beef':'beef mince','ground pork':'pork mince','aubergine':'eggplant','courgette':'zucchini','scallions':'spring onion','mac and cheese':'macaroni cheese','fish sticks':'fish fingers'};
function norm41(s){let t=String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();for(let [a,b] of Object.entries(aliases41).sort((a,b)=>b[0].length-a[0].length))t=t.replace(new RegExp('\\b'+a+'\\b','g'),b);return t;}
function dist41(a,b){let m=Array.from({length:a.length+1},(_,i)=>[i]);for(let j=0;j<=b.length;j++)m[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++){m[i][j]=Math.min(m[i-1][j]+1,m[i][j-1]+1,m[i-1][j-1]+(a[i-1]!==b[j-1]));if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])m[i][j]=Math.min(m[i][j],m[i-2][j-2]+1)}return m[a.length][b.length]}
function score41(q,n){q=norm41(q);n=norm41(n);if(!q)return 0;if(q===n)return 100;if(n.includes(q))return 85;let words=n.split(' '),scores=q.split(' ').map(t=>Math.max(...words.map(w=>{if(t===w)return 10;if(t.length>=2&&w.startsWith(t))return 8;let k=dist41(t,w);return t.length>=4&&k<=(t.length>=7?2:1)?6-k:0})));return scores.every(Boolean)?40+scores.reduce((a,b)=>a+b,0)/scores.length:0;}
let timer41;
local40=function(){clearTimeout(timer41);let input=$('foodQuery'),out=$('local40'),q=input.value.trim();if(!q){out.innerHTML='';return}let used=new Map();for(let x of d.foods||[])used.set(x.name,(used.get(x.name)||0)+1);let pool=[...(d.customFoods27||[]),...(d.foodCache33||[]),...generic41,...foods27];let seen=new Set();localResults27=pool.filter(x=>{let k=x.name.toLowerCase();if(seen.has(k))return false;seen.add(k);return true}).map(x=>({x,s:score41(q,x.name)})).filter(y=>y.s>0).sort((a,b)=>b.s-a.s||(used.get(b.x.name)||0)-(used.get(a.x.name)||0)).slice(0,20).map(y=>y.x);out.innerHTML='<p class="muted">Common foods & saved products · generic values are estimates per 100 g</p>'+localResults27.map((x,i)=>`<div class="f40row"><div><strong>${e(x.name)}</strong><small>${x.kcal} kcal / 100 g${x.serving_size?' · '+e(x.serving_size):''}</small></div>${btn('Choose',`portion40(localResults27[${i}])`)}</div>`).join('');if(!localResults27.length)out.innerHTML+='<p>No local match. Try a shorter name or search online.</p>';if(q.length>=3&&localResults27.length<3)timer41=setTimeout(()=>{if($('foodQuery')===input&&input.value.trim()===q)lookupFood(false)},900)};
