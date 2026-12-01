PS D:\AV Architect website\Website> Select-String -Path .\src\components\ProjectModal.tsx -Pattern "pointersRef" -Context 3,3

  src\components\ProjectModal.tsx:34:  const fullscreenRef = 
useRef<HTMLDivElement>(null);
  src\components\ProjectModal.tsx:35:  const closeButtonRef = 
useRef<HTMLButtonElement>(null);
  src\components\ProjectModal.tsx:36:
> src\components\ProjectModal.tsx:37:  const pointersRef = 
useRef<Map<number, { x: number; y: number }>>(
  src\components\ProjectModal.tsx:38:    new Map()
  src\components\ProjectModal.tsx:39:  );
  src\components\ProjectModal.tsx:40:
  src\components\ProjectModal.tsx:73:    
setIsImageFullscreen(false);
  src\components\ProjectModal.tsx:74:    resetImageZoom();
  src\components\ProjectModal.tsx:75:
> src\components\ProjectModal.tsx:76:    
pointersRef.current.clear();
  src\components\ProjectModal.tsx:77:  }, [project]);
  src\components\ProjectModal.tsx:78:
  src\components\ProjectModal.tsx:79:  // Lock background 
scrolling and handle Escape key
  src\components\ProjectModal.tsx:118:  }, [project]);
  src\components\ProjectModal.tsx:119:
  src\components\ProjectModal.tsx:120:  const getPointerDistance 
= (): number => {
> src\components\ProjectModal.tsx:121:    const points = 
Array.from(pointersRef.current.values());
  src\components\ProjectModal.tsx:122:
  src\components\ProjectModal.tsx:123:    if (points.length < 2) 
return 0;
  src\components\ProjectModal.tsx:124:
  src\components\ProjectModal.tsx:146:    setViewMode('3d');
  src\components\ProjectModal.tsx:147:    resetImageZoom();
  src\components\ProjectModal.tsx:148:
> src\components\ProjectModal.tsx:149:    
pointersRef.current.clear();
  src\components\ProjectModal.tsx:150:
  src\components\ProjectModal.tsx:151:    
dragRef.current.dragging = false;
  src\components\ProjectModal.tsx:152:    
pinchRef.current.active = false;
  src\components\ProjectModal.tsx:188:    
setIsImageFullscreen(false);
  src\components\ProjectModal.tsx:189:    resetImageZoom();
  src\components\ProjectModal.tsx:190:
> src\components\ProjectModal.tsx:191:    
pointersRef.current.clear();
  src\components\ProjectModal.tsx:192:
  src\components\ProjectModal.tsx:193:    
dragRef.current.dragging = false;
  src\components\ProjectModal.tsx:194:    
pinchRef.current.active = false;
  src\components\ProjectModal.tsx:344:                  y: 
event.clientY,
  src\components\ProjectModal.tsx:345:                };
  src\components\ProjectModal.tsx:346:
> src\components\ProjectModal.tsx:347:                
pointersRef.current.set(event.pointerId, {
  src\components\ProjectModal.tsx:348:                  x: 
event.clientX,
  src\components\ProjectModal.tsx:349:                  y: 
event.clientY,
  src\components\ProjectModal.tsx:350:                });
  src\components\ProjectModal.tsx:351:
> src\components\ProjectModal.tsx:352:                if 
(pointersRef.current.size === 1) {
  src\components\ProjectModal.tsx:353:                  
dragRef.current = {
  src\components\ProjectModal.tsx:354:                    
dragging: true,
  src\components\ProjectModal.tsx:355:                    lastX: 
event.clientX,
  src\components\ProjectModal.tsx:359:                  
event.currentTarget.setPointerCapture(event.pointerId);
  src\components\ProjectModal.tsx:360:                }
  src\components\ProjectModal.tsx:361:
> src\components\ProjectModal.tsx:362:                if 
(pointersRef.current.size === 2) {
  src\components\ProjectModal.tsx:363:                  
dragRef.current.dragging = false;
  src\components\ProjectModal.tsx:364:
  src\components\ProjectModal.tsx:365:                  const 
distance = getPointerDistance();
  src\components\ProjectModal.tsx:373:              }}
  src\components\ProjectModal.tsx:374:
  src\components\ProjectModal.tsx:375:              
onPointerMove={(event) => {
> src\components\ProjectModal.tsx:376:                if 
(!pointersRef.current.has(event.pointerId)) return;
  src\components\ProjectModal.tsx:377:
> src\components\ProjectModal.tsx:378:                
pointersRef.current.set(event.pointerId, {
  src\components\ProjectModal.tsx:379:                  x: 
event.clientX,
  src\components\ProjectModal.tsx:380:                  y: 
event.clientY,
  src\components\ProjectModal.tsx:381:                });
  src\components\ProjectModal.tsx:382:
  src\components\ProjectModal.tsx:383:                if (
> src\components\ProjectModal.tsx:384:                  
pointersRef.current.size === 2 &&
  src\components\ProjectModal.tsx:385:                  
pinchRef.current.active
  src\components\ProjectModal.tsx:386:                ) {
  src\components\ProjectModal.tsx:387:                  const 
distance = getPointerDistance();
  src\components\ProjectModal.tsx:403:                }
  src\components\ProjectModal.tsx:404:
  src\components\ProjectModal.tsx:405:                if (
> src\components\ProjectModal.tsx:406:                  
pointersRef.current.size === 1 &&
  src\components\ProjectModal.tsx:407:                  
dragRef.current.dragging &&
  src\components\ProjectModal.tsx:408:                  
zoomLevel > 1
  src\components\ProjectModal.tsx:409:                ) {
  src\components\ProjectModal.tsx:422:
  src\components\ProjectModal.tsx:423:              
onPointerUp={(event) => {
  src\components\ProjectModal.tsx:424:                if 
((event.target as HTMLElement).closest('button')) {
> src\components\ProjectModal.tsx:425:                  
pointersRef.current.delete(event.pointerId);
  src\components\ProjectModal.tsx:426:                  return;
  src\components\ProjectModal.tsx:427:                }
  src\components\ProjectModal.tsx:428:
  src\components\ProjectModal.tsx:432:                const 
deltaY =
  src\components\ProjectModal.tsx:433:                  
event.clientY - swipeStartRef.current.y;
  src\components\ProjectModal.tsx:434:
> src\components\ProjectModal.tsx:435:                
pointersRef.current.delete(event.pointerId);
  src\components\ProjectModal.tsx:436:
  src\components\ProjectModal.tsx:437:                if 
(pinchRef.current.active) {
> src\components\ProjectModal.tsx:438:                  if 
(pointersRef.current.size === 0) {
  src\components\ProjectModal.tsx:439:                    
pinchRef.current.active = false;
  src\components\ProjectModal.tsx:440:                    
dragRef.current.dragging = false;
  src\components\ProjectModal.tsx:441:                  }
  src\components\ProjectModal.tsx:452:                  return;
  src\components\ProjectModal.tsx:453:                }
  src\components\ProjectModal.tsx:454:
> src\components\ProjectModal.tsx:455:                if 
(pointersRef.current.size === 0) {
  src\components\ProjectModal.tsx:456:                  
dragRef.current.dragging = false;
  src\components\ProjectModal.tsx:457:                }
  src\components\ProjectModal.tsx:458:              }}
  src\components\ProjectModal.tsx:459:
  src\components\ProjectModal.tsx:460:              
onPointerCancel={(event) => {
> src\components\ProjectModal.tsx:461:                
pointersRef.current.delete(event.pointerId);
  src\components\ProjectModal.tsx:462:
> src\components\ProjectModal.tsx:463:                if 
(pointersRef.current.size === 0) {
  src\components\ProjectModal.tsx:464:                  
dragRef.current.dragging = false;
  src\components\ProjectModal.tsx:465:                  
pinchRef.current.active = false;
  src\components\ProjectModal.tsx:466:                }
