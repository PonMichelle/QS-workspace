// The Excel library is loaded on demand. After a new version is published, a page opened earlier
// asks for the old file name, which no longer exists. Then reload once to pick up the new version.
export const loadExcelJS=async()=>{
  try{ const m=(await import("exceljs")).default; try{ sessionStorage.removeItem("xlReload"); }catch{} return m; }
  catch(e){
    let done=false; try{ done=sessionStorage.getItem("xlReload")==="1"; sessionStorage.setItem("xlReload","1"); }catch{}
    if(!done){ alert("QS Workspace was updated. The page will reload now — please click the button again after it reloads."); location.reload(); await new Promise(()=>{}); }
    throw e;
  }
};
