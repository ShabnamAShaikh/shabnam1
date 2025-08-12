 function calc(opt)
        {
            let out;
            let a=document.getElementById('first').value;
            let b=document.getElementById('second').value;
           if(opt=="add"){
            out=`sum  is ${Number(a)+Number(b)}`
           }
           else if(opt=="sub"){
            out=`sub is ${Number(a)-Number(b)}`
           }
          else if(opt=="mul"){
            out=`multi is ${Number(a)*Number(b)}`
            }
            else{
                out=`div is ${Number(a)/Number(b)}`
            }
           
            document.getElementsByClassName('output')[0].innerText=out
        }

        