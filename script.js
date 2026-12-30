
    function hideAllBoxes() {
      var pre = document.getElementById("pre");
      var sugar = document.getElementById("sugar-box");
      var rate = document.getElementById("rate-box");
      var temp = document.getElementById("temp-box");

      if (pre) pre.style.display = "none";
      if (sugar) sugar.style.display = "none";
      if (rate) rate.style.display = "none";
      if (temp) temp.style.display = "none";
    }

    function Box() {
      hideAllBoxes();
      document.getElementById("inputpre").value = "";
      document.getElementById("pre").style.display = "block";
    }

    function closebox() {
      document.getElementById("inputpre").value = "";
      document.getElementById("pre").style.display = "none";
    }

    function goToBpPage() {
      var value = document.getElementById("inputpre").value.trim();
      if (value === "" || isNaN(Number(value))) {
        alert("Please enter a valid pressure value.");
        return;
      }
      localStorage.setItem("healthMetricType", "bp");
      localStorage.setItem("bloodPressureValue", value);
      window.location.href = "bloodpressure.html";
    }





    function sugarBox() {
      hideAllBoxes();
      document.getElementById("sugar-input").value = "";
      document.getElementById("sugar-box").style.display = "block";
    }

    function closeSugarBox() {
      document.getElementById("sugar-input").value = "";
      document.getElementById("sugar-box").style.display = "none";
    }

    function goToSugarPage() {
      var val = document.getElementById("sugar-input").value.trim();
      if (val === "" || isNaN(Number(val))) {
        alert("Please enter a valid blood sugar value!");
        return;
      }
      localStorage.setItem("healthMetricType", "sugar");
      localStorage.setItem("bloodSugarValue", val);
      window.location.href = "bloodsugar.html";
    }





    function rateBox() {
      hideAllBoxes();
      document.getElementById("rate-input").value = "";
      document.getElementById("rate-box").style.display = "block";
    }

    function closeRateBox() {
      document.getElementById("rate-input").value = "";
      document.getElementById("rate-box").style.display = "none";
    }

    function goToRatePage() {
      var rate = document.getElementById("rate-input").value.trim();
      if (rate === "" || isNaN(Number(rate))) {
        alert("Please enter a valid heart rate (BPM).");
        return;
      }
      localStorage.setItem("healthMetricType", "hr");
      localStorage.setItem("heartRateValue", rate);
      window.location.href = "heartrate.html";
    }






   function temperatureBox() {
      hideAllBoxes();
      document.getElementById("temp-input").value = "";
      document.getElementById("temp-box").style.display = "block";
    }

    function closeTemperatureBox() {
      document.getElementById("temp-input").value = "";
      document.getElementById("temp-box").style.display = "none";
    }

    function goToTemperaturePage() {
      var temp = document.getElementById("temp-input").value.trim();
      if (temp === "" || isNaN(Number(temp))) {
        alert("Please enter a valid body temperature (°C).");
        return;
      }
      localStorage.setItem("healthMetricType", "temp");
      localStorage.setItem("bodyTempValue", temp);
      window.location.href = "temperature.html";
    }

  
