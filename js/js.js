// document.write('it2');

// alert('hello world');

document.getElementById('it2').innerHTML='it3';
document.getElementById('it2').style.color='red';



// function changeColor() {
//     document.body.style.backgroundColor = "lightblue";
// }
    let isDefaultColor = true;
    function changeColor() {
        let body = document.body;
        if (isDefaultColor) {
            body.style.backgroundColor = "lightyellow";
            isDefaultColor = false;
        } else {
            body.style.backgroundColor = "linear-gradient(135deg, #cdb4ff, #a2d2ff)"; 
            isDefaultColor = true;
        }
    }

    let isImage1 = true; 
    function changeImage() {
        let image = document.getElementById("myImage");
        if (isImage1) {
            image.src = "../images/WebDesigner2.jpg";
            isImage1 = false; 
        } else {
            image.src = "../images/WebDesigner.jpg";
            isImage1 = true; 
        }
    }


    $("#sendMessage").click(function () {
      let name = $("#name").val();
      let email = $("#email").val();
      let phone = $("#phone").val();
      let message = $("#message").val();

      // Ajax تجريبي
      $.ajax({

        url: "https://jsonplaceholder.typicode.com/posts",
        method: "POST",
        data: { name, email, phone, message },
        success: function () {
          // إغلاق المودال
          $("#confirmModal").modal("hide");

          // إظهار Toast
          const toastLive = document.getElementById("liveToast");
          const toast = new 

bootstrap.Toast(toastLive);
          toast.show();

          // إعادة تعيين النموذج
          $("#contactForm")[0].reset();
        },
        error: function () {
          alert("حدث خطأ أثناء الإرسال ❌");
        }
      });
    });
