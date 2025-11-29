function saklar(action, lampu) {
  let lampu1 = document.getElementById("lampu1");
  let lampu2 = document.getElementById("lampu2");
  let lampu3 = document.getElementById("lampu3");
  let wrapper = document.getElementById("wrapper");

  if (action === "on") {
    if (lampu === 1) {
      lampu1.src = "img/on.gif";

      wrapper.classList.remove("bg-gray-100");
      wrapper.classList.add("bg-yellow-100");
    }
    if (lampu === 2) {
      lampu2.src = "img/on.gif";

      wrapper.classList.remove("bg-gray-100");
      wrapper.classList.add("bg-green-100");
    }
    if (lampu === 3) {
      lampu3.src = "img/on.gif";

      wrapper.classList.remove("bg-gray-100");
      wrapper.classList.add("bg-blue-300");
    }
  }

  if (action === "off") {
    if (lampu === 1) {
      lampu1.src = "img/off.gif";

      wrapper.classList.remove("bg-yellow-100");
      wrapper.classList.add("bg-gray-100");
    }
    if (lampu === 2) {
      lampu2.src = "img/off.gif";

      wrapper.classList.remove("bg-green-100");
      wrapper.classList.add("bg-gray-100");
    }
    if (lampu === 3) {
      lampu3.src = "img/off.gif";

      wrapper.classList.remove("bg-blue-100");
      wrapper.classList.add("bg-gray-100");
    }
  }
}
