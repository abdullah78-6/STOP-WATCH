let one=document.getElementById("one");
        let two=document.getElementById("two");
        let three=document.getElementById("three");
        let four=document.getElementById("four");
        let five=document.getElementById("five");
        let first=document.querySelector(".res");
        let second=document.querySelector(".get");
        var start=0;
        var valid;
        const increment=()=>{
            valid=setInterval(()=>{
                start++;
                first.innerHTML=start;
            },1100);
        };
        const reset=()=>{
            start=0;
            first.innerHTML=`${start}`;
        }
        const kills=()=>{
            clearInterval(valid);
        }
        const display=()=>{
            second.innerHTML=`time stops at ${start}`;
        }
        const deleted=()=>{
            second.innerHTML="";
        }
        one.addEventListener("click",()=>{
            increment();
        })

        two.addEventListener("click",()=>{
            reset();
        })


        three.addEventListener("click",()=>{
            kills();
        })


        four.addEventListener("click",()=>{
            display();
        })


        five.addEventListener("click",()=>{
            deleted();
        })