function customerReceipt_(name,id,detail) {
  const h = s => String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
  const row = (k,v) => '<tr><td style="border-top:1px solid #e2e9ee;padding:10px 0;color:#52647a;width:35%">'+k+'</td><td style="border-top:1px solid #e2e9ee;padding:10px 0;word-break:break-all"><b>'+h(v)+'</b></td></tr>';
  return '<div lang="ko" style="background:#eff3f7;padding:20px 6px;font:15px/1.75 Arial,Malgun Gothic,sans-serif;color:#263446">'+
    '<div style="max-width:600px;margin:auto;background:white;border-radius:16px;overflow:hidden">'+
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#214e47;color:#fff"><tr><td style="padding:24px 0 24px 22px"><b style="color:#dbf1e9">더공감 인테리어</b><div style="font-size:21px;line-height:1.5;font-weight:bold;margin-top:6px;word-break:keep-all">현장상담 확인서를 보내드립니다</div></td>'+
    '<td width="25%" style="padding-right:16px"><img alt="" width="115" style="width:100%;max-width:130px;display:block" src="https://doumman8204.github.io/interio/mail/room.png"></td></tr></table>'+
    '<div style="padding:22px"><b>'+h(name)+' 님, 안녕하세요.</b><br>상담 내용을 PDF로 정리했습니다. 첨부된 확인서에서 현장 정보와 선택하신 공사 항목을 확인해 주세요.'+
    '<table width="100%" cellspacing="0" cellpadding="0" style="font-size:14px;table-layout:fixed;margin:20px 0">'+row('상담일',detail)+row('접수번호',id)+'</table>'+
    '<div style="padding:15px;border-radius:9px;background:#dbf1e9;color:#214e47"><b>첨부 파일　·　PDF 1개</b><br>더공감 인테리어 현장상담 확인서</div></div>'+
    '<div style="padding:14px 22px;border-top:1px solid #e2e9ee;font-size:13px;color:#526277">수정할 내용이 있으면 상담 담당자에게 알려 주세요.</div></div></div>';
}
