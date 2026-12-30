import {useEffect,useRef,useState} from 'react';
export default function useCamera(){
  const [status,setStatus]=useState('off');
  const [error,setError]=useState('');
  const stream=useRef(null), request=useRef(0), video=useRef(null);
  const stop=()=>{
    request.current++;
    stream.current?.getTracks().forEach(t=>t.stop());
    stream.current=null;
    if(video.current) video.current.srcObject=null;
    setStatus('off');
  };
  useEffect(()=>()=>{request.current++;stream.current?.getTracks().forEach(t=>t.stop());stream.current=null;},[]);
  useEffect(()=>{
    if(status==='on' && video.current && stream.current) {
      video.current.srcObject=stream.current;
      video.current.play().catch(()=>{});
    }
  },[status]);
  const start=async()=>{
    if(status==='loading'||status==='on') return;
    setError('');
    if(!navigator.mediaDevices?.getUserMedia){setError('Camera unavailable on this device or connection. You can still explore the animated demo.');return;}
    const id=++request.current;
    setStatus('loading');
    try{
      const next=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false});
      if(id!==request.current){next.getTracks().forEach(t=>t.stop());return;}
      stream.current=next;
      next.getVideoTracks().forEach(t=>t.addEventListener('ended',()=>{
        if(id===request.current){stream.current?.getTracks().forEach(track=>track.stop());stream.current=null;setStatus('off');setError('Camera disconnected. Returning to the animated demo.');}
      }));
      setStatus('on');
    }catch(e){
      if(id!==request.current)return;
      setStatus('off');
      setError(e.name==='NotAllowedError'?'Camera access was not granted. Allow camera access in your browser to retry, or continue the animated demo.':'Camera unavailable. Continue with the animated demo.');
    }
  };
  return {status,error,start,stop,video};
}

