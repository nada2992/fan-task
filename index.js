let fanStatus = false;
let fanSpeed = 0;

function openFan() {
  fanStatus = true;
  fanSpeed = 1;
  console.log("Fan is ON at speed 1");
}

function closeFan() {
  fanStatus = false;
  fanSpeed = 0;
  console.log("Fan is OFF");
}

function toggle() {
  if (fanStatus === false) {
    openFan();
  } else {
    closeFan();
  }
}

function increaseSpeed() {
  if (fanSpeed < 5) {
    fanSpeed += 1;
    console.log(`Fan speed increased to ${fanSpeed}`);
  }
}

function decreaseSpeed() {
  if (fanSpeed > 1) {
    fanSpeed -= 1;
    console.log(`Fan speed decreased to ${fanSpeed}`);
  }
}
