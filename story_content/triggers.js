function ExecuteScript(strId)
{
  switch (strId)
  {
      case "6Ni2V0gMASs":
        Script1();
        break;
      case "63Hfht2TiSG":
        Script2();
        break;
      case "6bembQXiz5P":
        Script3();
        break;
      case "6P9QSn1z4LT":
        Script4();
        break;
      case "6ARdbVodCLr":
        Script5();
        break;
      case "5XeVOcVlwG9":
        Script6();
        break;
      case "6X2XBTcyyoT":
        Script7();
        break;
      case "6ZRq2L6M0gT":
        Script8();
        break;
      case "5rVYnp470Sq":
        Script9();
        break;
      case "6SpHN9Plk6f":
        Script10();
        break;
      case "6MCFDijGcjv":
        Script11();
        break;
      case "5th5I64tFE3":
        Script12();
        break;
      case "6pNMLtHluc0":
        Script13();
        break;
      case "5wbG1mHKfZu":
        Script14();
        break;
      case "5iQSk409O3X":
        Script15();
        break;
      case "662uzbmpyuo":
        Script16();
        break;
      case "5mbzAw2M2gW":
        Script17();
        break;
      case "5tbWWjcOSsM":
        Script18();
        break;
      case "5qqP6uz7RjY":
        Script19();
        break;
      case "6JVZiJy3fMG":
        Script20();
        break;
      case "5YnBy8YcWb0":
        Script21();
        break;
      case "5xbcEHA8laP":
        Script22();
        break;
      case "6NQPJDoAffA":
        Script23();
        break;
      case "64oyyIhMJKF":
        Script24();
        break;
      case "6Vuqltmzlvt":
        Script25();
        break;
      case "6U2rXpWKBmT":
        Script26();
        break;
      case "6qxnS24gHNO":
        Script27();
        break;
      case "5qIhtYVX2e0":
        Script28();
        break;
  }
}

window.InitExecuteScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
window.Script1 = function()
{
  const target = object('6fwvKZQQruh');
const duration = 750;
const easing = 'ease-out';
const id = '6dbtyPYY7pE';
const pulseAmount = 0.07;
player.addForTriggers(
id,
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script2 = function()
{
  player.once(() => {
const target = object('6fwvKZQQruh');
const duration = 750;
const easing = 'cubic-bezier(0.25, 1, 0.5, 1)';
const id = '6qwF75Owfhs';
const growAmount = 1;
const delay = 0;
addToTimeline(
target.animate(
player.emphasis.elastic(growAmount)
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script3 = function()
{
  const target = object('5m7ZYcFTJKg');
const duration = 750;
const easing = 'ease-out';
const id = '5XCtrwEwP3U';
const pulseAmount = 0.07;
player.addForTriggers(
id,
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script4 = function()
{
  const target = object('5rhIHpsRZHG');
const duration = 750;
const easing = 'ease-out';
const id = '5XMOoGaLtUd';
const pulseAmount = 0.07;
player.addForTriggers(
id,
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script5 = function()
{
  const target = object('68ucqPwjTiW');
const duration = 750;
const easing = 'ease-out';
const id = '5pZ9VrlZLvl';
const pulseAmount = 0.07;
player.addForTriggers(
id,
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script6 = function()
{
  const target = object('6ebSWZRQiSy');
const duration = 750;
const easing = 'ease-out';
const id = '5UpY5cDILoy';
const pulseAmount = 0.07;
player.addForTriggers(
id,
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script7 = function()
{
  const target = object('6Nvn25ucxwv');
const duration = 750;
const easing = 'ease-out';
const id = '5y6zMB8Ewwr';
const pulseAmount = 0.07;
player.addForTriggers(
id,
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script8 = function()
{
  const target = object('6Mt5RpF702C');
const duration = 750;
const easing = 'ease-out';
const id = '5XCtrwEwP3U';
const pulseAmount = 0.07;
player.addForTriggers(
id,
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script9 = function()
{
  const target = object('5fQPiLhtcRM');
const duration = 750;
const easing = 'ease-out';
const id = '5XMOoGaLtUd';
const pulseAmount = 0.07;
player.addForTriggers(
id,
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script10 = function()
{
  const target = object('5lnIuQ7wj0n');
const duration = 750;
const easing = 'ease-out';
const id = '5pZ9VrlZLvl';
const pulseAmount = 0.07;
player.addForTriggers(
id,
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script11 = function()
{
  const target = object('6mWUhLHrXKb');
const duration = 750;
const easing = 'ease-out';
const id = '5UpY5cDILoy';
const pulseAmount = 0.07;
player.addForTriggers(
id,
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script12 = function()
{
  const target = object('6bBdVh69QIZ');
const duration = 750;
const easing = 'ease-out';
const id = '5y6zMB8Ewwr';
const pulseAmount = 0.07;
player.addForTriggers(
id,
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script13 = function()
{
  const target = object('6L5k9eGjAEL');
const duration = 250;
const easing = 'ease-out';
const id = '66Py2xnY7kP';
const growAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script14 = function()
{
  const target = object('6L5k9eGjAEL');
const duration = 250;
const easing = 'ease-out';
const id = '66Py2xnY7kP_reverse';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script15 = function()
{
  const target = object('6PVUstWL7YZ');
const duration = 250;
const easing = 'ease-out';
const id = '5df7ykJPhCR';
const growAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script16 = function()
{
  const target = object('6PVUstWL7YZ');
const duration = 250;
const easing = 'ease-out';
const id = '5df7ykJPhCR_reverse';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script17 = function()
{
  const target = object('6PVUstWL7YZ');
const duration = 250;
const easing = 'cubic-bezier(0.25, 1, 0.5, 1)';
const id = '5nmUeTLlYmj';
const growAmount = 1.2;
player.addForTriggers(
id,
target.animate(
player.emphasis.elastic(growAmount)
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script18 = function()
{
  const target = object('6obdz7Ou6od');
const duration = 750;
const easing = 'ease-out';
const id = '5XCtrwEwP3U';
const pulseAmount = 0.07;
player.addForTriggers(
id,
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script19 = function()
{
  const target = object('6SLuyQO5VZr');
const duration = 750;
const easing = 'ease-out';
const id = '5XMOoGaLtUd';
const pulseAmount = 0.07;
player.addForTriggers(
id,
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script20 = function()
{
  const target = object('5Z5Z4Q2voSP');
const duration = 750;
const easing = 'ease-out';
const id = '5pZ9VrlZLvl';
const pulseAmount = 0.07;
player.addForTriggers(
id,
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script21 = function()
{
  const target = object('5uCAbjAzKUv');
const duration = 750;
const easing = 'ease-out';
const id = '5UpY5cDILoy';
const pulseAmount = 0.07;
player.addForTriggers(
id,
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script22 = function()
{
  const target = object('6MmT18nb7Tl');
const duration = 750;
const easing = 'ease-out';
const id = '5y6zMB8Ewwr';
const pulseAmount = 0.07;
player.addForTriggers(
id,
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script23 = function()
{
  const target = object('5nA1qZoEHQ7');
const duration = 250;
const easing = 'ease-out';
const id = '5zODutrfSMi';
const growAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script24 = function()
{
  const target = object('5nA1qZoEHQ7');
const duration = 250;
const easing = 'ease-out';
const id = '5zODutrfSMi_reverse';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script25 = function()
{
  const target = object('6m7YMNO0VAW');
const duration = 250;
const easing = 'ease-out';
const id = '662Kwk3nhyj';
const growAmount = 0.1;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script26 = function()
{
  const target = object('6m7YMNO0VAW');
const duration = 250;
const easing = 'ease-out';
const id = '662Kwk3nhyj_reverse';
const growAmount = 0;
player.addForTriggers(
id,
target.animate(
[ {scale: `${1 + growAmount}` } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script27 = function()
{
  const target = object('6m7YMNO0VAW');
const duration = 250;
const easing = 'cubic-bezier(0.25, 1, 0.5, 1)';
const id = '6mHjnsMJwc2';
const growAmount = 1.2;
player.addForTriggers(
id,
target.animate(
player.emphasis.elastic(growAmount)
,
  { fill: 'forwards', duration, easing }
)
);
}

window.Script28 = function()
{
  const target = object('5rCRQ9HmjO3');
const duration = 750;
const easing = 'ease-out';
const id = '6d5FudEUZ7P';
const pulseAmount = 0.07;
player.addForTriggers(
id,
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

};
