<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <script>
        // let alarm=function(){
        
        //     console.log('subha hogyi uth jaa.');
        // };
       
        // setTimeout(alarm,5000);
        // setTimeout(
        //     () => console.log('subha'),
        // 5000)
    
        //  console.log('alarm set');
        let alarm=() => console.log(`subha hogyi,uth jao. ${new Date()}`);
       // let timerId=setTimeout(alarm,1000);
        //console.log(`alarm set with timerId: ${timerId}`);
      // clearTimeout(timerId);
     let intervalId=setInterval(alarm,1000)
    //learInterval(intervalId);
    setTimeout(() =>clearInterval(intervalId),5000);


    </script>
</body>
</html>
