(() => {
'use strict';
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s));
const zh=()=>document.documentElement.lang==='zh-CN',tr=(a,b)=>zh()?b:a;
const asset=name=>'assets/'+name+'.webp';
const state={modality:0,image:0,video:0,frame:0,module:0,object:0,benchmark:0,region:0};
const boat='24% 53.7%,34% 52%,35% 50%,39% 49%,42% 48%,45% 48%,49% 47%,51% 47%,52.4% 44.5%,54% 43%,55% 40%,56.6% 40%,58.6% 47.7%,60.2% 47%,61.5% 48.2%,66.5% 48.5%,67.5% 50%,67% 51%,70% 51%,71% 53.7%,73% 55%,74.7% 56%,76% 59.6%,29% 59.8%';
const hills='0 35.4%,8% 34.4%,22% 34.9%,26% 36.4%,28% 35.5%,39% 37%,50% 35%,56% 34.5%,64% 34.5%,79% 36%,94% 34.9%,100% 36.4%';
const regions=[
 ['large white yacht','大型白色游艇','#a93036','#ffe5e3','#ff665c',50,54,boat],
 ['calm blue water','平静的蓝色水面','#096445','#ccf6e3','#11b379',63,80,'0 59.2%,30% 60%,77% 59.8%,100% 59.1%,100% 100%,0 100%'],
 ['green trees','绿树','#174fa6','#dceaff','#2772ee',81,46,hills+',100% 59%,'+boat.split(',').slice(0,-1).reverse().join(',')+',29% 59.8%,0 59.2%'],
 ['blue sky','蓝天','#8c4b09','#ffebcb','#ed9826',35,18,hills+',100% 0,0 0']
];
function setRegion(i){
 const pin=$('.target'),mask=$('.tint');
 mask.style.opacity=i===-1?0:.9;
 mask.style.clipPath=i>=0?'polygon('+regions[i][7]+')':'none';
 pin.hidden=i<0;
 if(i>=0){const r=regions[i];pin.style.cssText='--dot:'+r[4]+';left:'+r[5]+'%;top:'+r[6]+'%'}
 all('#sentence button').forEach((el,k)=>el.setAttribute('aria-pressed',k===i));
 $('#original').setAttribute('aria-pressed',i===-1);$('#all-masks').setAttribute('aria-pressed',i===-2);
}
function sentence(){
 const parts=tr(['A ',' floats across the ', ', surrounded by ', ', creating a beautiful and serene scene under the ','.'],['一艘','驶过','，四周环绕着','，在','下构成一幅宁静优美的画面。']);
 const el=$('#sentence');el.replaceChildren();
 regions.forEach(([en,cn,dark,light],i)=>{
  const b=document.createElement('button');b.textContent=tr(en,cn);
  b.style.cssText='--strong:'+dark+';--light:'+light;
  b.onpointerenter=e=>{if(e.pointerType==='mouse')setRegion(i)};
  b.onpointerleave=()=>setRegion(state.region);
  b.onclick=()=>{state.region=i;setRegion(i)};
  el.append(parts[i],b);
 });el.append(parts[4]);setRegion(state.region);
}
for(const [sel,i] of [['#original',-1],['#all-masks',-2]])$(sel).onclick=()=>{state.region=state.region===i?0:i;setRegion(state.region)};
const examples=[[
 ['globe','Region captioning','区域描述','Please describe the masked region in detail.','请详细描述掩码标注的区域。','A large, spherical globe sculpture covered in a mosaic of white, irregularly shaped tiles. The globe features a blue band with the word “Reuse” in white, stylized letters.','一座大型球形地球仪雕塑，表面由形状不规则的白色瓷砖拼成。球体上有一条蓝色带状装饰，印着白色艺术字“Reuse”。'],
 ['laptops','Region classification','区域分类','Please identify the labels of each marked region in the image.','请识别图像中标注区域的类别。','Screen of the laptop computer.','笔记本电脑屏幕。'],
 ['boys','Referring expression segmentation','指代表达分割','A boy with a red shirt with grey sleeves. Please output a segmentation mask.','请分割穿着灰袖红上衣的男孩。','The blue mask covers the boy seated on the right.','蓝色掩码覆盖了坐在右边的男孩。'],
 ['earmuffs','Reasoning segmentation','推理分割','What is the object used to protect the ears in this image? Please output a segmentation mask.','图中用什么保护耳朵？请输出分割掩码。','The mask isolates the earmuff on the person facing away from the camera.','掩码标出了背对镜头的人佩戴的防护耳罩。'],
 ['signal','Detailed referring segmentation','详细描述指代分割','Find the square pedestrian signal with a black background and a red illuminated hand on the left side of the street.','请分割街道左侧黑底、亮着红色手掌的方形行人信号灯。','The mask marks the small pedestrian signal beside the intersection.','掩码标出了路口旁的小型行人信号灯。']
],[
 ['car','Video object segmentation','视频目标分割','Can you segment the black car in this video?','可以把视频中的黑色汽车分割出来吗？','The blue mask follows the same car as it turns and moves away from the camera.','汽车转弯并逐渐驶离镜头，蓝色掩码始终跟随同一辆车。'],
 ['interview','Referring video description','视频指代描述','Please outline the significant details of the marked section in the video.','请描述视频中标注区域的重要细节。','The woman in the video has short brown hair and is wearing glasses. She is dressed in a gray top and a gray blazer. She appears to be sitting and looking slightly to her left.','视频中的女士留着棕色短发，戴着眼镜，身穿灰色上衣和灰色西装外套。她坐着，视线稍微偏向左侧。']
]];
function active(sel,n){all(sel+' button').forEach((b,i)=>b.setAttribute('aria-pressed',i===n))}
function group(id,fn){all('#'+id+' button').forEach((el,i)=>el.onclick=()=>{active('#'+id,i);fn(i)})}
const current=()=>examples[state.modality][state.modality?state.video:state.image];
const nameOf=r=>tr(r[1],r[2]);
function frame(el,file,i){
 const v=file==='car';
 el.style.backgroundImage='url("'+asset(file)+'")';
 el.style.backgroundSize=v?'334% 121%':'327% 111%';
 el.style.backgroundPosition=['0%','50%','100%'][i]+' '+(v?'54%':'50%');
}
function refreshDemo(){
 const r=current(),v=state.modality;
 $('#demo-name').textContent=nameOf(r);
 $('#prompt').textContent=tr(r[3],r[4]);
 $('#reply').textContent=tr(r[5],r[6]);
 const maskExample=state.modality?state.video===0:state.image>1;
 $('.reply span').textContent=maskExample?tr('Predicted mask','预测掩码'):tr('UniFC caption','UniFC 描述');
 if(r[0]==='laptops')$('.reply span').textContent=tr('UniFC label','UniFC 标签');
 $('#photo').style.aspectRatio=v?'1.86':'1.45';
 $('#snapshot').classList.toggle('video',!!v);
 $('#snapshot').style.cssText='';
 $('#film').hidden=!v;$('#film').replaceChildren();
 if(v){
  for(let i=0;i<3;i++){
   const b=document.createElement('button');
   b.setAttribute('aria-label',tr('Keyframe ','关键帧 ')+(i+1));
   b.onclick=()=>{state.frame=i;frame($('#snapshot'),r[0],i);active('#film',i)};
   frame(b,r[0],i);$('#film').append(b);
  }
  frame($('#snapshot'),r[0],state.frame);active('#film',state.frame)
 }else $('#snapshot').style.backgroundImage='url("'+asset(r[0])+'")';
 active('#samples',v?state.video:state.image)
}
function samples(){
 $('#samples').replaceChildren();
 examples[state.modality].forEach((r,i)=>{
  const b=document.createElement('button');
  b.title=nameOf(r);b.setAttribute('aria-label',b.title);
  if(state.modality){const pic=document.createElement('span');pic.className='frame-img';frame(pic,r[0],1);b.append(pic)}
  else{const pic=new Image();pic.alt='';pic.src=asset(r[0]);b.append(pic)}
  b.onclick=()=>{state[state.modality?'video':'image']=i;state.frame=0;refreshDemo()};
  $('#samples').append(b)
 });refreshDemo()
}
group('modality',i=>{state.modality=i;state.frame=0;samples()});
$('#car-demo').addEventListener('click',()=>{
 state.video=0;
 $('#modality button:nth-child(2)').click();
});
const modules=['extractor','temporal','pipeline'];
function method(i){
 state.module=i;const buttons=all('#modules button');
 buttons.forEach((b,k)=>{b.setAttribute('aria-expanded',k===i);$('#details'+k).hidden=k!==i});
 const im=$('#diagram img');im.src=asset(modules[i]);im.alt=buttons[i].textContent;
}
all('#modules button').forEach((b,i)=>b.onclick=()=>method(i));
function objects(i){
 state.object=i;$('#responses-grid').classList.toggle('toy',!!i);
 $('#explain').textContent=i?tr('Look for the blue plush toy at the far end of the table. Both tokens respond most strongly near its face.','观察餐桌尽头的蓝色毛绒玩具。两个标记的强响应都集中在它的脸部附近。'):tr('The target is the black taxi to the left of the double-decker bus. Both the visual prompt and the segmentation token respond to the small vehicle.','目标是双层巴士左侧的黑色出租车。视觉提示和分割标记都对这辆小车产生了明显响应。');
 all('#responses-grid figure').forEach((f,j)=>{
  const pic=f.querySelector('img'),label=f.querySelector('figcaption').textContent;
  pic.src=asset((i?'table':'van')+['','-vp','-seg'][j]);pic.alt=label;
  f.querySelector('button').setAttribute('aria-label',tr('Enlarge ','放大')+label)
 })
}
group('objects',objects);
const values=[
 [['RefCOCO','val · cIoU',82.9,83.6],['RefCOCO+','val · cIoU',78.5,79.4],['RefCOCOg','val (U) · cIoU',81.9,82.5],['ReasonSeg','cIoU',66.1,67.3],['DL-RES','cIoU',80.9,82.8]],
 [['MeViS','val_u · J&F',60.4,60.7],['ReVOS','J&F',61.8,62.4],['Ref-DAVIS17','J&F',76.1,78.8],['Ref-SAV','Long · J&F',52.4,53.1],['Ref-SAV','Overall · J&F',41.5,42.8]]
];
const narrow=matchMedia('(max-width:760px)');
function scores(i){
 state.benchmark=i;const rows=values[i],headers=rows.map(r=>r[0]+'<small>'+r[1]+'</small>'),models=['UniFC 2B','UniFC 4B'];
 const cols=[tr(narrow.matches?'Dataset':'Model',narrow.matches?'数据集':'模型'),...narrow.matches?models:headers];
 const data=narrow.matches?rows.map((r,k)=>[headers[k],r[2],r[3]]):models.map((m,k)=>[m,...rows.map(r=>r[k+2])]);
 const tip=i?tr('Referring video object segmentation. J&F averages region similarity and boundary accuracy. Higher is better.','视频指代目标分割。J&F 是区域相似度与边界准确率的平均值，越高越好。'):tr('Image segmentation results use cumulative intersection over union (cIoU). Higher is better.','图像分割结果采用累积交并比（cIoU），数值越高越好。');
 $('#score').innerHTML='<div class="scorebox"><table><thead><tr>'+cols.map(t=>'<th scope="col">'+t+'</th>').join('')+'</tr></thead><tbody>'+data.map(r=>'<tr><th scope="row">'+r[0]+'</th>'+r.slice(1).map(v=>'<td>'+v.toFixed(1)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div><p>'+tip+'</p>'
}
narrow.addEventListener('change',()=>scores(state.benchmark));
group('benchmarks',scores);
const modal=$('#lightbox'),zone=$('.zoom-area');
function zoom(on){zone.classList.toggle('large',on);$('#scale').textContent=on?'−':'＋';$('#scale').setAttribute('aria-pressed',on)}
function enlarge(src,label){
 $('#full').src=src;$('#full').alt=label;$('#light-title').textContent=label;
 zoom(false);modal.showModal();zone.scrollTo(0,0)
}
$('#photo').onclick=()=>enlarge(asset(current()[0]),nameOf(current()));
all('.see:not(#photo)').forEach(b=>b.onclick=()=>enlarge(b.querySelector('img').src,b.querySelector('img').alt));
$('#scale').onclick=()=>zoom(!zone.classList.contains('large'));
$('#full').onclick=e=>{const box=e.target.getBoundingClientRect();const rx=(e.clientX-box.left)/box.width,ry=(e.clientY-box.top)/box.height;$('#scale').click();zone.scrollTo(rx*e.target.clientWidth-zone.clientWidth/2,ry*e.target.clientHeight-zone.clientHeight/2)};
$('#close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal)modal.close()};
function render(){sentence();samples();objects(state.object);method(state.module);scores(state.benchmark)}
render();document.addEventListener('researchlanguage',render);
const maskCases=[
 [['motorway','Truck on the highway','高速公路上的货车'],['still-life','Bottle and fruit','水瓶与水果'],['harbor','City skyline','城市天际线']],
 [['pet','An animal rolling over','翻身的小动物'],['bird','A bird in motion','移动中的禽鸟'],['mat','A partially hidden mat','被遮挡的垫子']],
 [['dog','The dog’s nose','小狗的鼻子'],['fruit','A box of produce','一箱蔬果']]
];
const galleryNotes=[
 ['Drag the divider to compare the photograph with the region masks. Each color separates one object or part of the scene.','拖动分隔线对比原图与区域掩码。不同颜色分别标记场景里的物体或区域。'],
 ['Follow the blue mask across four sampled frames. The yellow outline traces the visible region as its shape changes.','对比四个采样帧中的蓝色掩码。黄色轮廓标出了目标的可见区域，可以观察形状的变化。'],
 ['Compare the green reference mask with the blue reconstruction. In the overlay, yellow shows where they overlap, green marks missed pixels and red marks extra pixels.','绿色是真实掩码，蓝色是重建掩码。叠加图中，黄色表示重合区域，绿色表示遗漏的像素，红色表示多出的像素。']
];
let kind=0,chosen=[0,0,0];
const slider=$('#reveal');
slider.oninput=()=>$('#split').style.setProperty('--pos',slider.value+'%');
function maskUpdate(){
 const row=maskCases[kind][chosen[kind]],file=row[0],label=tr(row[1],row[2]);
 $('#case-title').textContent=label;
 $('#case-text').textContent=tr(...galleryNotes[kind]);
 $('#split').hidden=!!kind;$('.panels').hidden=!kind;
 active('#case-picker',chosen[kind]);
 if(!kind){
  all('#split img').forEach((el,k)=>{el.src=asset(file+(k?'-masks':''));el.alt=label+(k?tr(' with masks','区域掩码'):'')});
  slider.oninput();
 }else{
  const desc=kind===1?[[0,96,192,336],[0,80,161,281],[0,121,241,422]][chosen[kind]].map(n=>tr('Frame '+n,'第 '+n+' 帧')):tr(['Image','Reference','Reconstruction','Overlay'],['原图','真实掩码','重建掩码','叠加图']);
  $('.panels').replaceChildren();
  desc.forEach((text,i)=>{
   const b=document.createElement('button'),image=new Image(),tag=document.createElement('span');
   b.className='see';image.alt='';image.src=asset(file+i);tag.textContent=text;b.append(image,tag);
   b.onclick=()=>enlarge(image.src,label+' · '+text);$('.panels').append(b);
  })
 }
}
function maskSeries(n){
 kind=n;$('#case-picker').replaceChildren();
 maskCases[n].forEach(([file,en,cn],i)=>{
  const b=document.createElement('button'),img=new Image();img.alt=tr(en,cn);img.src=asset(file+(n?'0':''));
  b.title=img.alt;b.append(img);b.onclick=()=>{chosen[kind]=i;slider.value='47';maskUpdate()};$('#case-picker').append(b)
 });maskUpdate()
}
group('mask-types',maskSeries);maskSeries(0);
document.addEventListener('researchlanguage',()=>maskSeries(kind));
})();
