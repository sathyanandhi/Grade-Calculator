
        var username=prompt("Enter your Name");
        var tamil=parseInt(prompt("Enter the marks in Tamil"));
        var english=parseInt(prompt("Enter the marks in English"));
        var maths=parseInt(prompt("Enter the marks in Maths"));
        var science=parseInt(prompt("Enter the marks in Science"));
        var ss=parseInt(prompt("Enter the marks in SS"));
       document.writeln("Name : "+username +"<br/>");
        document.writeln("Tamil : "+tamil+"</br>");
         document.writeln("English : "+english+"<br/>");
        document.writeln("Maths : "+maths+"<br/>");
         document.writeln("Science : "+science+"<br/>");
         document.writeln("Social Science : "+ss+"<br/>");
         let totalmarks=tamil+english+maths+science+ss;
         alert("The total marks of 5 subject is :" +totalmarks);
         document.writeln("The total marks of 5 subject is :" +totalmarks+"<br/>");
       let average=(totalmarks)/5;
       alert("The average of 5 subject is :"+average);
          
          document.writeln("The average of 5 subject is : " +average+"</br>");
                   
          


          if (average <= 100 && average >= 90) {
            document.writeln("The result in grade is  :"+ " A+");
            alert("The result in grade is  :"+ " A+");     

      }else if(average <= 89.9 && average >= 80) {
      document.writeln("The result in grade is  :"+ " A");
            alert("The result in grade is  :"+ " A");  


             }else if(average <= 79.9 && average >= 70) {
              document.writeln("The result in grade is  :"+ " B");
            alert("The result in grade is  :"+ " B");  

             }else if(average <= 69.9 && average >= 60) {
      document.writeln("The result in grade is  :"+ " C");
            alert("The result in grade is  :"+ " C");  
                }
              else if(average <= 59.9 && average >= 50) {
      document.writeln("The result in grade is  :"+ " D");
            alert("The result in grade is  :"+ " D");  
            }
      else if(average<50){
    document.writeln("The result in grade is  :"+ " F");
            alert("The result in grade is  :"+ " F");  
        }
      else{
        document.writeln("Enter the correct input value");
            alert("Enter the correct input value");  
      }
