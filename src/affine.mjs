export const affine=(x,w,b)=>({x,w,b,product:x*w,y:x*w+b});
export const relu=x=>Math.max(0,x);
