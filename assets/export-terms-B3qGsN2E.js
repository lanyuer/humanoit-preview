const s="humanoit.export.character.2026-12-10";function p(){return c(s,"Character package terms",`
      <p>Character exports can include meshes, rig data, textures or hair from Epic Games.
      Review the <a href="./licenses/Unreal-Engine.txt" target="_blank" rel="noopener">publisher agreement</a> (December 10, 2026).</p>
      <p>By selecting “I agree and download”, I accept that agreement, including applicable royalty obligations,
      for this and subsequent covered exports. I have authority to agree for any organization I represent.</p>
      <p><a href="./licenses/index.html#exports" target="_blank" rel="noopener">Other asset terms and credits</a></p>`)}function c(a,n,o){let r=!1,t;return function(){if(r)return!0;try{if(sessionStorage.getItem(a)==="accepted")return!0}catch{}if(t)return t;const e=document.createElement("dialog");return e.className="license-dialog",e.setAttribute("aria-label",n),e.innerHTML=`
      <h2>${n}</h2>
      ${o}
      <form method="dialog">
        <button value="cancel" autofocus>Cancel</button>
        <button value="agree">I agree and download</button>
      </form>`,document.body.append(e),e.showModal(),t=new Promise(i=>{e.onclose=()=>{if(r=e.returnValue==="agree",r)try{sessionStorage.setItem(a,"accepted")}catch{}e.remove(),t=null,i(r)}}),t}}const u=["","For assets from Epic Games, retain the applicable notices and review the publisher terms before sharing.","https://www.unrealengine.com/eula/unrealengine","Unreal® is a trademark or registered trademark of Epic Games, Inc. in the United States of America and elsewhere.","Unreal® Engine, Copyright 1998 - 2026, Epic Games, Inc. All rights reserved."];export{p as a,c,u as e};
