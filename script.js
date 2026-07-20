// فتح الموقع بعد كلمة المرور

function openSite(){

    let password =
    document.getElementById("password").value;


    if(password === "4/12/2009"){

        document.getElementById("login").style.display="none";

        document.getElementById("main").style.display="block";


        // تشغيل المؤثرات

        startFireworks();

        createStars();

        createHearts();

        startTyping();

        updateCounter();


    }else{

        document.getElementById("error").innerHTML =
        "❌ كلمة المرور غير صحيحة";

    }

}




// عداد مدة العلاقة

function updateCounter(){

    let start =
    new Date("2024-06-01");


    setInterval(()=>{

        let now =
        new Date();


        let diff =
        now - start;


        let days =
        Math.floor(
        diff/(1000*60*60*24)
        );


        let hours =
        Math.floor(
        (diff/(1000*60*60))%24
        );


        let minutes =
        Math.floor(
        (diff/(1000*60))%60
        );


        document.getElementById("counter").innerHTML =

        "❤️ معًا منذ " +
        days +
        " يوم و " +
        hours +
        " ساعة و " +
        minutes +
        " دقيقة ❤️";


    },1000);

}

// إنشاء النجوم

function createStars(){

    setInterval(()=>{

        let star = document.createElement("div");

        star.className="star";

        star.innerHTML="⭐";


        star.style.left =
        Math.random()*100 + "%";


        star.style.animationDuration =
        (3 + Math.random()*5) + "s";


        star.style.fontSize =
        (10 + Math.random()*20) + "px";


        document.querySelector(".stars")
        .appendChild(star);



        setTimeout(()=>{

            star.remove();

        },8000);



    },300);

}





// إنشاء القلوب

function createHearts(){

    setInterval(()=>{


        let heart =
        document.createElement("div");


        heart.className="heart";


        heart.innerHTML="❤️";



        heart.style.left =
        Math.random()*100 + "%";



        heart.style.animationDuration =
        (4 + Math.random()*5) + "s";



        heart.style.fontSize =
        (15 + Math.random()*25) + "px";



        document.querySelector(".hearts")
        .appendChild(heart);



        setTimeout(()=>{

            heart.remove();

        },9000);



    },500);

}





// كتابة رسالة الحب

function startTyping(){

    let text =

    "منذ أن دخلت حياتي وأنت أجمل شيء حدث لي ❤️ أتمنى أن نبقى معًا دائمًا ونصنع أجمل الذكريات 💖";


    let i=0;


    let box =
    document.getElementById("typing");



    let timer =
    setInterval(()=>{


        box.innerHTML += text[i];


        i++;


        if(i >= text.length){

            clearInterval(timer);

        }


    },80);


}

// الألعاب النارية

const canvas =
document.getElementById("fireworks");

const ctx =
canvas.getContext("2d");


canvas.width =
window.innerWidth;

canvas.height =
window.innerHeight;



let particles=[];



function createExplosion(x,y){


    for(let i=0;i<100;i++){


        particles.push({

            x:x,

            y:y,


            speedX:
            (Math.random()-0.5)*10,


            speedY:
            (Math.random()-0.5)*10,


            size:
            Math.random()*4+1,


            life:100,


            color:
            `hsl(${Math.random()*360},100%,60%)`

        });


    }

}





function animateFireworks(){


    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );



    particles.forEach((p,index)=>{


        ctx.beginPath();


        ctx.arc(
            p.x,
            p.y,
            p.size,
            0,
            Math.PI*2
        );


        ctx.fillStyle=p.color;

        ctx.fill();



        p.x += p.speedX;

        p.y += p.speedY;


        p.speedY +=0.05;


        p.life--;



        if(p.life<=0){

            particles.splice(index,1);

        }


    });



    requestAnimationFrame(
        animateFireworks
    );


}