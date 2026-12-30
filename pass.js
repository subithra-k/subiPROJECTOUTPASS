const pass = {
  id:'56910', name:'SUBITHRASRI KARTHIKEYAN', cardNumber:'25011102099',
  department:'Department of Computer Science and Engineering',
  course:'B. Tech. Computer Science and Engineering IOT',
  fields:[
    ['Email ID','subithrasri25110158@snuchennai.edu.in'],
    ['Program','B. Tech. Computer Science and Engineering IOT'],
    ['Department',null],['Section','B. Tech. CSE (IoT) B'],
    ['Date and Time of the outpass','2026-12-31 10:00:00'],['Description','Leaving']
  ],
  stages:[
    ['Created','Dec 31, 2026 09:00 am'],
    ['Working day<br>outpass_Parent','Dec 31, 2026 09:00 am','Approved','Dec 31, 2026 09:08 am'],
    ['Working day<br>outpass_Admin','Dec 31, 2026 09:08 am','Approved (Closed)','Dec 31, 2026 09:32 am']
  ]
}
const card=location.pathname.endsWith('/qr.html')

const avatar='<span class="avatar"></span>'
const main=document.querySelector('main')
if(card){
  document.body.className='card'
  main.innerHTML=`${avatar}<h1>${pass.name}</h1>
    <div>${pass.cardNumber}</div><div>${pass.department}</div>
    <div>${pass.course}</div><div>Request ID : ${pass.id}</div>
    <img class="code" src="code.png" alt="QR code">`
}else{
  main.innerHTML=`<section>
    <div><label>Request ID</label>${pass.id}</div>
    <div><label>Status</label>Approved</div>
    <div><label>Created By</label>${avatar}${pass.name}</div>
    </section>
    <a class="open" href="qr.html"><label>QR Code</label>
    <svg viewBox="0 0 42 42" fill="none" stroke="currentColor" stroke-width="1.6">
    <path d="M1 7V1H7M35 1H41V7M41 35V41H35M7 41H1V35M21 5V37M5 21H37"/>
    <g id="box"><rect x="6" y="6" width="11" height="11"/><rect x="10" y="10" width="3" height="3"/></g>
    <use href="#box" x="19"/><use href="#box" y="19"/><use href="#box" x="19" y="19"/></svg></a>
    <article>${pass.stages.map(([role,start,status,end])=>`<div class="stage">
    <div>${role}<small>${start}</small>${status?'<aside>1 Updates</aside>':''}</div>
    ${status?`<div class="approved">${status}<small>${end}</small></div>`:''}</div>`).join('')}</article>
    <dl>${[['Name',pass.name],...pass.fields].map(([key,value])=>`<dt>${key}</dt><dd>${value??pass.department}</dd>`).join('')}</dl>`
}


if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('./sw.js').catch(console.error)
}
