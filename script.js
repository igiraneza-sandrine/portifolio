// LOAD ABOUT
fetch("/api/public/about")
.then(res => res.json())
.then(data => {
  document.getElementById("aboutData").innerHTML = `
    <h3>${data.fullName}</h3>
    <p>${data.description}</p>
    <p>${data.email}</p>
  `;
});


// LOAD PROJECTS
fetch("/api/public/projects")
.then(res => res.json())
.then(data => {
  let output = "";

  data.forEach(project => {
    output += `
      <div>
        <h3>${project.title}</h3>
        <p>${project.description}</p>
      </div>
    `;
  });

  document.getElementById("projectList").innerHTML = output;
});


// LOAD SKILLS
fetch("/api/public/skills")
.then(res => res.json())
.then(data => {
  let output = "";

  data.forEach(skill => {
    output += `
      <div>
        <h3>${skill.name}</h3>
        <p>${skill.level}</p>
      </div>
    `;
  });

  document.getElementById("skillList").innerHTML = output;
});


// SEND MESSAGE
document.getElementById("contactForm").addEventListener("submit", async(e)=>{
  e.preventDefault();

  const res = await fetch("/api/public/message",{
    method:"POST",
    headers:{
      "Content-Type":"application/json"
    },
    body:JSON.stringify({
      name:document.getElementById("name").value,
      email:document.getElementById("email").value,
      message:document.getElementById("message").value
    })
  });

  const data = await res.json();

  document.getElementById("response").innerText = data.message;
});