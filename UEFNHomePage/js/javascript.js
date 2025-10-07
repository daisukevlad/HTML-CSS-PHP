// let winHeight,winScroll,scrollPos;
// $(window).on('load scroll',function(){
// 	winScroll = $(window).scrollTop();
// 	winHeight = $(window).height();
// 	scrollPos = winHeight * 0.9 + winScroll;
// 	$(".slidein").each(function(){
// 		if($(this).offset().top <= scrollPos){
// 			$(this).addClass("show");
// 		}else{
// 			$(this).removeClass("show");
// 		}
// 	});
// });




//menuのバックグラウンドにランダムで画像表示
const targets = document.querySelectorAll('.target');

for(const target of targets){
	console.log(target)


	target.addEventListener('mouseenter', () => {
		target.classList.add('menuhover')
		const random = Math.random();
		if(random <0.25){
			target.classList.add('menuback1');
		}else if(random >= 0.25 && random <= 0.5){
			target.classList.add('menuback2');
		}else if(random >= 0.5 && random <= 0.75){
			target.classList.add('menuback3');
		}else target.classList.add('menuback4');
		
		
			
			// console.log(`マウスON ${target.classList}`);
	});

	target.addEventListener('mouseout', () => {
	target.classList.remove('menuhover');
	target.classList.remove('menuback1');
	target.classList.remove('menuback2');
	target.classList.remove('menuback3');
	target.classList.remove('menuback4');
	
	// console.log(`マウスoff ${target.classList}`);
	});

}


//遷移時フェードイン

$(function() {
$('body').fadeIn(1000); //1秒かけてフェードイン！
});
	


//ゲーム一覧が下からフェードイン

$(function () {
  const fade_bottom = 50; // 画面下からどの位置でフェードさせるか(px)
  const fade_move = 100; // どのぐらい要素を動かすか(px)
  const fade_time = 800; // フェードの時間(ms)
  // フェード前のcssを定義
  $(".scroll-fade-up").css({
    opacity: 0,
    transform: "translateY(" + fade_move + "px)",
    transition: fade_time + "ms",
  });
  // スクロールまたはロードするたびに実行
  $(window).on("scroll load", function () {
    const scroll_top = $(this).scrollTop();
    const scroll_bottom = scroll_top + $(this).height();
    const fade_position = scroll_bottom - fade_bottom;
    $(".scroll-fade-up").each(function () {
      const this_position = $(this).offset().top;
      if (fade_position > this_position) {
        $(this).css({
          opacity: 1,
          transform: "translateY(0)",
        });
      }
    });
  });
});

//トップページ画像カットイン
$(function() {
	setTimeout(function(){
		$('.start p').fadeIn(1600);
	},500); //0.5秒後にロゴをフェードイン!
	
	setTimeout(function(){
		$('.start').fadeOut(500);
	},2500); //2.5秒後にロゴ含め真っ白背景をフェードアウト！
	
});




const gotop = document.querySelector('.gotop');
gotop.style.position = 'fixed';
gotop.style.bottom = '-60px';
gotop.style.right = '30px';
let appear = false;

window.addEventListener('scroll', () => {
  	if (window.scrollY > 100) {
		if (!appear) {
			appear = true;
			gotop.style.transition = 'bottom 0.3s';
			gotop.style.bottom = '30px';
			
			const gotopimg = document.querySelector(".gotop");
			console.log(gotopimg);
			for(i=0;i<=100;i++){
					gotopimg.classList.remove("gotop1");
					gotopimg.classList.remove("gotop2");
					gotopimg.classList.remove("gotop3");
					gotopimg.classList.remove("gotop4");
					
				}
			const gotoprandom = Math.random()
			
			if(gotoprandom<0.25){
				gotopimg.classList.add("gotop1");
			}else if(gotoprandom >= 0.25 && gotoprandom <= 0.5){
				gotopimg.classList.add("gotop2");
			}else if(gotoprandom >= 0.5 && gotoprandom <= 0.75){
				gotopimg.classList.add("gotop3");
			}else gotopimg.classList.add("gotop4");





		}
 	} 	else {
			if (appear) {
				appear = false;
				gotop.style.transition = 'bottom 0.3s';
				gotop.style.bottom = '-60px';

				
				
				if (!appear) {
					clearTimeout(timer)
				}
			}
		}
});
gotop.addEventListener('click', () => {
  	window.scrollTo({top: 0, behavior: 'smooth'});
});



const contacttitle =document.querySelector('.contacttitle');

const titlenone = document.querySelector('.titlenone');

	
	contacttitle.addEventListener("keyup",(event)=>{
		const valuetitle = event.currentTarget.value;
		if(!valuetitle){
			
			titlenone.textContent = "タイトルを入力してください";
		}else titlenone.textContent= "";
	});


const contacttext =document.querySelector('.contacttext');
const textnone = document.querySelector('.textnone');

	contacttext.addEventListener("keyup",(event)=>{
		
		const valuetext = event.currentTarget.value;
		console.log(valuetext)
		if(!valuetext){
			
			textnone.textContent = "お問い合わせ内容を入力してください";
			console.log("1");
		}else textnone.textContent = "";
			console.log("2");
	});
 

// const submit = document.querySelector('.submit');
// 	submit.addEventListener('mouseenter',()=>{
// 		submit.style.backgroundColor = "#FFFFFF";
// 		submit.addEventListener('mouseout',()=>{
// 		submit.style.backgroundColor = "#000000";
// 	});
// });
	