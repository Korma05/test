let newRequest = new XMLHttpRequest();
newRequest.open("Get", "https://api.github.com/users/Korma/repos");
newRequest.send();
console.log(newRequest);

newRequest.onreadystatechange = function () {
  console.log(newRequest.readyState);
  console.log(newRequest.status);
  if (this.readyState == 4 && this.status == 200) {
    console.log(this.responseText);
  }
};
