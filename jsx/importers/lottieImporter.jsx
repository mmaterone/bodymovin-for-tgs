/*jslint vars: true , plusplus: true, devel: true, nomen: true, regexp: true, indent: 4, maxerr: 50 */
/*global File, Folder, FolderItem, $, KeyframeEase, Shape, app, MaskMode, TrackMatteType, KeyframeInterpolationType, ImportOptions, TextDocument, ParagraphJustification */

$.__bodymovin.bm_lottieImporter = (function () {

	var bm_eventDispatcher = $.__bodymovin.bm_eventDispatcher;

	var ob = {};

	var mainFolder;
	var elements = {};
	var gradientPointCounts = {};
	var frameRate = 0;
	$.__bodymovin.__gradientImportAlerts = $.__bodymovin.__gradientImportAlerts || [];

		var gradientPresetBinaries = {
		2: "RIFX\x00\x00\n`FaFXhead\x00\x00\x00\x10\x00\x00\x00\x03\x00\x00\x00W\x00\x00\x00\x01\x00\x00\x00\x00LIST\x00\x00\n<bescbeso\x00\x00\x008\x00\x00\x00\x01\x00\x00\x00\x01\x00\x00\x00\x00\x00\x00`\x00\x00\x18\x00\x00\x00\x00\x00\x04\x00\x01\x00\x01\x07\x80\x048?\xf0\x00\x00\x00\x00\x00\x00?\xf0\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\xff\xff\xff\xffLIST\x00\x00\x01\x84tdsptdot\x00\x00\x00\x04\xff\xff\xff\xfftdpl\x00\x00\x00\x04\x00\x00\x00\x05LIST\x00\x00\x00@tdsitdix\x00\x00\x00\x04\xff\xff\xff\xfftdmn\x00\x00\x00(ADBE Root Vectors Group\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00LIST\x00\x00\x00@tdsitdix\x00\x00\x00\x04\x00\x00\x00\x00tdmn\x00\x00\x00(ADBE Vector Group\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00LIST\x00\x00\x00@tdsitdix\x00\x00\x00\x04\xff\xff\xff\xfftdmn\x00\x00\x00(ADBE Vectors Group\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00LIST\x00\x00\x00@tdsitdix\x00\x00\x00\x04\x00\x00\x00\x02tdmn\x00\x00\x00(ADBE Vector Graphic - G-Fill\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00LIST\x00\x00\x00@tdsitdix\x00\x00\x00\x04\xff\xff\xff\xfftdmn\x00\x00\x00(ADBE Vector Grad Colors\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00tdsn\x00\x00\x00\x07Colors\x00\x00LIST\x00\x00\x00dtdsptdot\x00\x00\x00\x04\xff\xff\xff\xfftdpl\x00\x00\x00\x04\x00\x00\x00\x01LIST\x00\x00\x00@tdsitdix\x00\x00\x00\x04\xff\xff\xff\xfftdmn\x00\x00\x00(ADBE End of path sentinel\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00LIST\x00\x00\x07\xe8GCstLIST\x00\x00\x00\xb0tdbstdsb\x00\x00\x00\x04\x00\x00\x00\x01tdsn\x00\x00\x00\x07Colors\x00\x00tdb4\x00\x00\x00|\xdb\x99\x00\x01\x00\x07\x00\x00\xff\xff\xff\xff\x00\x00`\x00?\x1a6\xe2\xeb\x1cC-?\xf0\x00\x00\x00\x00\x00\x00?\xf0\x00\x00\x00\x00\x00\x00?\xf0\x00\x00\x00\x00\x00\x00?\xf0\x00\x00\x00\x00\x00\x00\x00\x01\x00\b\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x01\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00cdat\x00\x00\x00\x04\x00\x00\x00\x00LIST\x00\x00\x07$GCkyUtf8\x00\x00\x07\x18<?xml version=\'1.0\'?>\n<prop.map version=\'4\'>\n<prop.list>\n<prop.pair>\n<key>Gradient Color Data</key>\n<prop.list>\n<prop.pair>\n<key>Alpha Stops</key>\n<prop.list>\n<prop.pair>\n<key>Stops List</key>\n<prop.list>\n<prop.pair>\n<key>Stop-0</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_0_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-1</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_1_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stops Size</key>\n<int type=\'unsigned\' size=\'32\'>2</int>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Color Stops</key>\n<prop.list>\n<prop.pair>\n<key>Stops List</key>\n<prop.list>\n<prop.pair>\n<key>Stop-0</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_0_COLOR\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-1</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_1_COLOR\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stops Size</key>\n<int type=\'unsigned\' size=\'32\'>2</int>\n</prop.pair>\n</prop.list>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Gradient Colors</key>\n<string>1.0</string>\n</prop.pair>\n</prop.list>\n</prop.map>\n<?xpacket begin=\"\xef\xbb\xbf\" id=\"W5M0MpCehiHzreSzNTczkc9d\"?>\n<x:xmpmeta xmlns:x=\"adobe:ns:meta/\" x:xmptk=\"Adobe XMP Core 5.6-c014 79.156821, 2014/08/29-03:07:50        \">\n   <rdf:RDF xmlns:rdf=\"http://www.w3.org/1999/02/22-rdf-syntax-ns#\">\n      <rdf:Description rdf:about=\"\"\n            xmlns:dc=\"http://purl.org/dc/elements/1.1/\"\n            xmlns:xmp=\"http://ns.adobe.com/xap/1.0/\"\n            xmlns:xmpMM=\"http://ns.adobe.com/xap/1.0/mm/\"\n            xmlns:stEvt=\"http://ns.adobe.com/xap/1.0/sType/ResourceEvent#\">\n         <dc:format>application/vnd.adobe.aftereffects.preset-animation</dc:format>\n         <xmp:CreatorTool>Adobe After Effects CC 2014 (Macintosh)</xmp:CreatorTool>\n         <xmp:CreateDate>2018-01-20T12:34:50-05:00</xmp:CreateDate>\n         <xmp:MetadataDate>2018-01-20T12:34:50-05:00</xmp:MetadataDate>\n         <xmp:ModifyDate>2018-01-20T12:34:50-05:00</xmp:ModifyDate>\n         <xmpMM:InstanceID>xmp.iid:9f2e7e7b-65a7-49aa-beb9-509e3e6907bd</xmpMM:InstanceID>\n         <xmpMM:DocumentID>xmp.did:9f2e7e7b-65a7-49aa-beb9-509e3e6907bd</xmpMM:DocumentID>\n         <xmpMM:OriginalDocumentID>xmp.did:9f2e7e7b-65a7-49aa-beb9-509e3e6907bd</xmpMM:OriginalDocumentID>\n         <xmpMM:History>\n            <rdf:Seq>\n               <rdf:li rdf:parseType=\"Resource\">\n                  <stEvt:action>created</stEvt:action>\n                  <stEvt:instanceID>xmp.iid:9f2e7e7b-65a7-49aa-beb9-509e3e6907bd</stEvt:instanceID>\n                  <stEvt:when>2018-01-20T12:34:50-05:00</stEvt:when>\n                  <stEvt:softwareAgent>Adobe After Effects CC 2014 (Macintosh)</stEvt:softwareAgent>\n               </rdf:li>\n            </rdf:Seq>\n         </xmpMM:History>\n      </rdf:Description>\n   </rdf:RDF>\n</x:xmpmeta>\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n<?xpacket end=\"w\"?>\n",
		4: "RIFX\x00\x00\x0e\xbeFaFXhead\x00\x00\x00\x10\x00\x00\x00\x03\x00\x00\x00W\x00\x00\x00\x01\x00`\x00\x00LIST\x00\x00\x0e\x9abescbeso\x00\x00\x008\x00\x00\x00\x01\x00\x00\x00\x01\x00\x00\x00\x00\x00\x00`\x00\x00\x18\x00\x00\x00\x00\x00\x04\x00\x01\x00\x01\x07\x80\x048?\xf0\x00\x00\x00\x00\x00\x00?\xf0\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\xff\xff\xff\xffLIST\x00\x00\x01\x84tdsptdot\x00\x00\x00\x04\xff\xff\xff\xfftdpl\x00\x00\x00\x04\x00\x00\x00\x05LIST\x00\x00\x00@tdsitdix\x00\x00\x00\x04\xff\xff\xff\xfftdmn\x00\x00\x00(ADBE Root Vectors Group\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00LIST\x00\x00\x00@tdsitdix\x00\x00\x00\x04\x00\x00\x00\x00tdmn\x00\x00\x00(ADBE Vector Group\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00LIST\x00\x00\x00@tdsitdix\x00\x00\x00\x04\xff\xff\xff\xfftdmn\x00\x00\x00(ADBE Vectors Group\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00LIST\x00\x00\x00@tdsitdix\x00\x00\x00\x04\x00\x00\x00\x02tdmn\x00\x00\x00(ADBE Vector Graphic - G-Fill\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00LIST\x00\x00\x00@tdsitdix\x00\x00\x00\x04\xff\xff\xff\xfftdmn\x00\x00\x00(ADBE Vector Grad Colors\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00tdsn\x00\x00\x00\x07Colors\x00\x00LIST\x00\x00\x00dtdsptdot\x00\x00\x00\x04\xff\xff\xff\xfftdpl\x00\x00\x00\x04\x00\x00\x00\x01LIST\x00\x00\x00@tdsitdix\x00\x00\x00\x04\xff\xff\xff\xfftdmn\x00\x00\x00(ADBE End of path sentinel\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00LIST\x00\x00\fFGCstLIST\x00\x00\x00\xb0tdbstdsb\x00\x00\x00\x04\x00\x00\x00\x01tdsn\x00\x00\x00\x07Colors\x00\x00tdb4\x00\x00\x00|\xdb\x99\x00\x01\x00\x07\x00\x00\xff\xff\xff\xff\x00\x00`\x00?\x1a6\xe2\xeb\x1cC-?\xf0\x00\x00\x00\x00\x00\x00?\xf0\x00\x00\x00\x00\x00\x00?\xf0\x00\x00\x00\x00\x00\x00?\xf0\x00\x00\x00\x00\x00\x00\x00\x01\x00\b\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x01\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00cdat\x00\x00\x00\x04\x00\x00\x00\x00LIST\x00\x00\v\x82GCkyUtf8\x00\x00\vv<?xml version=\'1.0\'?>\n<prop.map version=\'4\'>\n<prop.list>\n<prop.pair>\n<key>Gradient Color Data</key>\n<prop.list>\n<prop.pair>\n<key>Alpha Stops</key>\n<prop.list>\n<prop.pair>\n<key>Stops List</key>\n<prop.list>\n<prop.pair>\n<key>Stop-0</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_0_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-1</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_1_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-2</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_2_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-3</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_3_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stops Size</key>\n<int type=\'unsigned\' size=\'32\'>4</int>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Color Stops</key>\n<prop.list>\n<prop.pair>\n<key>Stops List</key>\n<prop.list>\n<prop.pair>\n<key>Stop-0</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_0_COLOR\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-1</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_1_COLOR\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-2</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_2_COLOR\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-3</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_3_COLOR\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stops Size</key>\n<int type=\'unsigned\' size=\'32\'>4</int>\n</prop.pair>\n</prop.list>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Gradient Colors</key>\n<string>1.0</string>\n</prop.pair>\n</prop.list>\n</prop.map>\n<?xpacket begin=\"\xef\xbb\xbf\" id=\"W5M0MpCehiHzreSzNTczkc9d\"?>\n<x:xmpmeta xmlns:x=\"adobe:ns:meta/\" x:xmptk=\"Adobe XMP Core 5.6-c014 79.156821, 2014/08/29-03:07:50        \">\n   <rdf:RDF xmlns:rdf=\"http://www.w3.org/1999/02/22-rdf-syntax-ns#\">\n      <rdf:Description rdf:about=\"\"\n            xmlns:dc=\"http://purl.org/dc/elements/1.1/\"\n            xmlns:xmp=\"http://ns.adobe.com/xap/1.0/\"\n            xmlns:xmpMM=\"http://ns.adobe.com/xap/1.0/mm/\"\n            xmlns:stEvt=\"http://ns.adobe.com/xap/1.0/sType/ResourceEvent#\">\n         <dc:format>application/vnd.adobe.aftereffects.preset-animation</dc:format>\n         <xmp:CreatorTool>Adobe After Effects CC 2014 (Macintosh)</xmp:CreatorTool>\n         <xmp:CreateDate>2018-01-20T12:34:50-05:00</xmp:CreateDate>\n         <xmp:MetadataDate>2018-01-20T12:34:50-05:00</xmp:MetadataDate>\n         <xmp:ModifyDate>2018-01-20T12:34:50-05:00</xmp:ModifyDate>\n         <xmpMM:InstanceID>xmp.iid:9f2e7e7b-65a7-49aa-beb9-509e3e6907bd</xmpMM:InstanceID>\n         <xmpMM:DocumentID>xmp.did:9f2e7e7b-65a7-49aa-beb9-509e3e6907bd</xmpMM:DocumentID>\n         <xmpMM:OriginalDocumentID>xmp.did:9f2e7e7b-65a7-49aa-beb9-509e3e6907bd</xmpMM:OriginalDocumentID>\n         <xmpMM:History>\n            <rdf:Seq>\n               <rdf:li rdf:parseType=\"Resource\">\n                  <stEvt:action>created</stEvt:action>\n                  <stEvt:instanceID>xmp.iid:9f2e7e7b-65a7-49aa-beb9-509e3e6907bd</stEvt:instanceID>\n                  <stEvt:when>2018-01-20T12:34:50-05:00</stEvt:when>\n                  <stEvt:softwareAgent>Adobe After Effects CC 2014 (Macintosh)</stEvt:softwareAgent>\n               </rdf:li>\n            </rdf:Seq>\n         </xmpMM:History>\n      </rdf:Description>\n   </rdf:RDF>\n</x:xmpmeta>\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n<?xpacket end=\"w\"?>\n",
		8: "RIFX\x00\x00\x17zFaFXhead\x00\x00\x00\x10\x00\x00\x00\x03\x00\x00\x00W\x00\x00\x00\x01\x00a\x00\x00LIST\x00\x00\x17Vbescbeso\x00\x00\x008\x00\x00\x00\x01\x00\x00\x00\x01\x00\x00\x00\x00\x00\x00`\x00\x00\x18\x00\x00\x00\x00\x00\x04\x00\x01\x00\x01\x07\x80\x048?\xf0\x00\x00\x00\x00\x00\x00?\xf0\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\xff\xff\xff\xffLIST\x00\x00\x01\x84tdsptdot\x00\x00\x00\x04\xff\xff\xff\xfftdpl\x00\x00\x00\x04\x00\x00\x00\x05LIST\x00\x00\x00@tdsitdix\x00\x00\x00\x04\xff\xff\xff\xfftdmn\x00\x00\x00(ADBE Root Vectors Group\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00LIST\x00\x00\x00@tdsitdix\x00\x00\x00\x04\x00\x00\x00\x00tdmn\x00\x00\x00(ADBE Vector Group\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00LIST\x00\x00\x00@tdsitdix\x00\x00\x00\x04\xff\xff\xff\xfftdmn\x00\x00\x00(ADBE Vectors Group\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00LIST\x00\x00\x00@tdsitdix\x00\x00\x00\x04\x00\x00\x00\x02tdmn\x00\x00\x00(ADBE Vector Graphic - G-Fill\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00LIST\x00\x00\x00@tdsitdix\x00\x00\x00\x04\xff\xff\xff\xfftdmn\x00\x00\x00(ADBE Vector Grad Colors\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00tdsn\x00\x00\x00\x07Colors\x00\x00LIST\x00\x00\x00dtdsptdot\x00\x00\x00\x04\xff\xff\xff\xfftdpl\x00\x00\x00\x04\x00\x00\x00\x01LIST\x00\x00\x00@tdsitdix\x00\x00\x00\x04\xff\xff\xff\xfftdmn\x00\x00\x00(ADBE End of path sentinel\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00LIST\x00\x00\x15\x02GCstLIST\x00\x00\x00\xb0tdbstdsb\x00\x00\x00\x04\x00\x00\x00\x01tdsn\x00\x00\x00\x07Colors\x00\x00tdb4\x00\x00\x00|\xdb\x99\x00\x01\x00\x07\x00\x00\xff\xff\xff\xff\x00\x00`\x00?\x1a6\xe2\xeb\x1cC-?\xf0\x00\x00\x00\x00\x00\x00?\xf0\x00\x00\x00\x00\x00\x00?\xf0\x00\x00\x00\x00\x00\x00?\xf0\x00\x00\x00\x00\x00\x00\x00\x01\x00\b\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x01\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00cdat\x00\x00\x00\x04\x00\x00\x00\x00LIST\x00\x00\x14>GCkyUtf8\x00\x00\x142<?xml version=\'1.0\'?>\n<prop.map version=\'4\'>\n<prop.list>\n<prop.pair>\n<key>Gradient Color Data</key>\n<prop.list>\n<prop.pair>\n<key>Alpha Stops</key>\n<prop.list>\n<prop.pair>\n<key>Stops List</key>\n<prop.list>\n<prop.pair>\n<key>Stop-0</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_0_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-1</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_1_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-2</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_2_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-3</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_3_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-4</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_4_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-5</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_5_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-6</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_6_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-7</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_7_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stops Size</key>\n<int type=\'unsigned\' size=\'32\'>8</int>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Color Stops</key>\n<prop.list>\n<prop.pair>\n<key>Stops List</key>\n<prop.list>\n<prop.pair>\n<key>Stop-0</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_0_COLOR\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-1</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_1_COLOR\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-2</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_2_COLOR\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-3</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_3_COLOR\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-4</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_4_COLOR\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-5</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_5_COLOR\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-6</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_6_COLOR\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-7</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_7_COLOR\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stops Size</key>\n<int type=\'unsigned\' size=\'32\'>8</int>\n</prop.pair>\n</prop.list>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Gradient Colors</key>\n<string>1.0</string>\n</prop.pair>\n</prop.list>\n</prop.map>\n<?xpacket begin=\"\xef\xbb\xbf\" id=\"W5M0MpCehiHzreSzNTczkc9d\"?>\n<x:xmpmeta xmlns:x=\"adobe:ns:meta/\" x:xmptk=\"Adobe XMP Core 5.6-c014 79.156821, 2014/08/29-03:07:50        \">\n   <rdf:RDF xmlns:rdf=\"http://www.w3.org/1999/02/22-rdf-syntax-ns#\">\n      <rdf:Description rdf:about=\"\"\n            xmlns:dc=\"http://purl.org/dc/elements/1.1/\"\n            xmlns:xmp=\"http://ns.adobe.com/xap/1.0/\"\n            xmlns:xmpMM=\"http://ns.adobe.com/xap/1.0/mm/\"\n            xmlns:stEvt=\"http://ns.adobe.com/xap/1.0/sType/ResourceEvent#\">\n         <dc:format>application/vnd.adobe.aftereffects.preset-animation</dc:format>\n         <xmp:CreatorTool>Adobe After Effects CC 2014 (Macintosh)</xmp:CreatorTool>\n         <xmp:CreateDate>2018-01-20T12:34:50-05:00</xmp:CreateDate>\n         <xmp:MetadataDate>2018-01-20T12:34:50-05:00</xmp:MetadataDate>\n         <xmp:ModifyDate>2018-01-20T12:34:50-05:00</xmp:ModifyDate>\n         <xmpMM:InstanceID>xmp.iid:9f2e7e7b-65a7-49aa-beb9-509e3e6907bd</xmpMM:InstanceID>\n         <xmpMM:DocumentID>xmp.did:9f2e7e7b-65a7-49aa-beb9-509e3e6907bd</xmpMM:DocumentID>\n         <xmpMM:OriginalDocumentID>xmp.did:9f2e7e7b-65a7-49aa-beb9-509e3e6907bd</xmpMM:OriginalDocumentID>\n         <xmpMM:History>\n            <rdf:Seq>\n               <rdf:li rdf:parseType=\"Resource\">\n                  <stEvt:action>created</stEvt:action>\n                  <stEvt:instanceID>xmp.iid:9f2e7e7b-65a7-49aa-beb9-509e3e6907bd</stEvt:instanceID>\n                  <stEvt:when>2018-01-20T12:34:50-05:00</stEvt:when>\n                  <stEvt:softwareAgent>Adobe After Effects CC 2014 (Macintosh)</stEvt:softwareAgent>\n               </rdf:li>\n            </rdf:Seq>\n         </xmpMM:History>\n      </rdf:Description>\n   </rdf:RDF>\n</x:xmpmeta>\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n<?xpacket end=\"w\"?>\n",
		12: "RIFX\u0000\u0000\u001dtFaFXhead\u0000\u0000\u0000\u0010\u0000\u0000\u0000\u0003\u0000\u0000\u0000W\u0000\u0000\u0000\u0001\u0000a\u0000\u0000LIST\u0000\u0000\u001dPbescbeso\u0000\u0000\u00008\u0000\u0000\u0000\u0001\u0000\u0000\u0000\u0001\u0000\u0000\u0000\u0000\u0000\u0000`\u0000\u0000\u0018\u0000\u0000\u0000\u0000\u0000\u0004\u0000\u0001\u0000\u0001\u0007\u0080\u00048?\u00f0\u0000\u0000\u0000\u0000\u0000\u0000?\u00f0\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u00ff\u00ff\u00ff\u00ffLIST\u0000\u0000\u0001\u0084tdsptdot\u0000\u0000\u0000\u0004\u00ff\u00ff\u00ff\u00fftdpl\u0000\u0000\u0000\u0004\u0000\u0000\u0000\u0005LIST\u0000\u0000\u0000@tdsitdix\u0000\u0000\u0000\u0004\u00ff\u00ff\u00ff\u00fftdmn\u0000\u0000\u0000(ADBE Root Vectors Group\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000LIST\u0000\u0000\u0000@tdsitdix\u0000\u0000\u0000\u0004\u0000\u0000\u0000\u0000tdmn\u0000\u0000\u0000(ADBE Vector Group\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000LIST\u0000\u0000\u0000@tdsitdix\u0000\u0000\u0000\u0004\u00ff\u00ff\u00ff\u00fftdmn\u0000\u0000\u0000(ADBE Vectors Group\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000LIST\u0000\u0000\u0000@tdsitdix\u0000\u0000\u0000\u0004\u0000\u0000\u0000\u0002tdmn\u0000\u0000\u0000(ADBE Vector Graphic - G-Fill\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000LIST\u0000\u0000\u0000@tdsitdix\u0000\u0000\u0000\u0004\u00ff\u00ff\u00ff\u00fftdmn\u0000\u0000\u0000(ADBE Vector Grad Colors\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000tdsn\u0000\u0000\u0000\u0007Colors\u0000\u0000LIST\u0000\u0000\u0000dtdsptdot\u0000\u0000\u0000\u0004\u00ff\u00ff\u00ff\u00fftdpl\u0000\u0000\u0000\u0004\u0000\u0000\u0000\u0001LIST\u0000\u0000\u0000@tdsitdix\u0000\u0000\u0000\u0004\u00ff\u00ff\u00ff\u00fftdmn\u0000\u0000\u0000(ADBE End of path sentinel\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000LIST\u0000\u0000\u001a\u00fcGCstLIST\u0000\u0000\u0000\u00b0tdbstdsb\u0000\u0000\u0000\u0004\u0000\u0000\u0000\u0001tdsn\u0000\u0000\u0000\u0007Colors\u0000\u0000tdb4\u0000\u0000\u0000|\u00db\u0099\u0000\u0001\u0000\u0007\u0000\u0000\u00ff\u00ff\u00ff\u00ff\u0000\u0000`\u0000?\u001a6\u00e2\u00eb\u001cC-?\u00f0\u0000\u0000\u0000\u0000\u0000\u0000?\u00f0\u0000\u0000\u0000\u0000\u0000\u0000?\u00f0\u0000\u0000\u0000\u0000\u0000\u0000?\u00f0\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0001\u0000\b\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0001\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000cdat\u0000\u0000\u0000\u0004\u0000\u0000\u0000\u0000LIST\u0000\u0000\u001a8GCkyUtf8\u0000\u0000\u001a,<?xml version='1.0'?>\n<prop.map version='4'>\n<prop.list>\n<prop.pair>\n<key>Gradient Color Data</key>\n<prop.list>\n<prop.pair>\n<key>Alpha Stops</key>\n<prop.list>\n<prop.pair>\n<key>Stops List</key>\n<prop.list>\n<prop.pair>\n<key>Stop-0</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_0_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-1</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_1_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-2</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_2_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-3</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_3_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-4</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_4_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-5</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_5_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-6</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_6_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-7</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_7_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-8</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_8_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-9</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_9_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-10</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_10_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-11</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_11_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stops Size</key>\n<int type='unsigned' size='32'>12</int>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Color Stops</key>\n<prop.list>\n<prop.pair>\n<key>Stops List</key>\n<prop.list>\n<prop.pair>\n<key>Stop-0</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_0_COLOR\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-1</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_1_COLOR\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-2</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_2_COLOR\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-3</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_3_COLOR\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-4</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_4_COLOR\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-5</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_5_COLOR\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-6</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_6_COLOR\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-7</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_7_COLOR\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-8</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_8_COLOR\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-9</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_9_COLOR\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-10</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_10_COLOR\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-11</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_11_COLOR\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stops Size</key>\n<int type='unsigned' size='32'>12</int>\n</prop.pair>\n</prop.list>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Gradient Colors</key>\n<string>1.0</string>\n</prop.pair>\n</prop.list>\n</prop.map>\n<?xpacket begin=\"\u00ef\u00bb\u00bf\" id=\"W5M0MpCehiHzreSzNTczkc9d\"?>\n<x:xmpmeta xmlns:x=\"adobe:ns:meta/\" x:xmptk=\"Adobe XMP Core 5.6-c014 79.156821, 2014/08/29-03:07:50        \">\n   <rdf:RDF xmlns:rdf=\"http://www.w3.org/1999/02/22-rdf-syntax-ns#\">\n      <rdf:Description rdf:about=\"\"\n            xmlns:dc=\"http://purl.org/dc/elements/1.1/\"\n            xmlns:xmp=\"http://ns.adobe.com/xap/1.0/\"\n            xmlns:xmpMM=\"http://ns.adobe.com/xap/1.0/mm/\"\n            xmlns:stEvt=\"http://ns.adobe.com/xap/1.0/sType/ResourceEvent#\">\n         <dc:format>application/vnd.adobe.aftereffects.preset-animation</dc:format>\n         <xmp:CreatorTool>Adobe After Effects CC 2014 (Macintosh)</xmp:CreatorTool>\n         <xmp:CreateDate>2018-01-20T12:34:50-05:00</xmp:CreateDate>\n         <xmp:MetadataDate>2018-01-20T12:34:50-05:00</xmp:MetadataDate>\n         <xmp:ModifyDate>2018-01-20T12:34:50-05:00</xmp:ModifyDate>\n         <xmpMM:InstanceID>xmp.iid:9f2e7e7b-65a7-49aa-beb9-509e3e6907bd</xmpMM:InstanceID>\n         <xmpMM:DocumentID>xmp.did:9f2e7e7b-65a7-49aa-beb9-509e3e6907bd</xmpMM:DocumentID>\n         <xmpMM:OriginalDocumentID>xmp.did:9f2e7e7b-65a7-49aa-beb9-509e3e6907bd</xmpMM:OriginalDocumentID>\n         <xmpMM:History>\n            <rdf:Seq>\n               <rdf:li rdf:parseType=\"Resource\">\n                  <stEvt:action>created</stEvt:action>\n                  <stEvt:instanceID>xmp.iid:9f2e7e7b-65a7-49aa-beb9-509e3e6907bd</stEvt:instanceID>\n                  <stEvt:when>2018-01-20T12:34:50-05:00</stEvt:when>\n                  <stEvt:softwareAgent>Adobe After Effects CC 2014 (Macintosh)</stEvt:softwareAgent>\n               </rdf:li>\n            </rdf:Seq>\n         </xmpMM:History>\n      </rdf:Description>\n   </rdf:RDF>\n</x:xmpmeta>\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n<?xpacket end=\"w\"?>\n",
		16: "RIFX\u0000\u0000#tFaFXhead\u0000\u0000\u0000\u0010\u0000\u0000\u0000\u0003\u0000\u0000\u0000W\u0000\u0000\u0000\u0001\u0000a\u0000\u0000LIST\u0000\u0000#Pbescbeso\u0000\u0000\u00008\u0000\u0000\u0000\u0001\u0000\u0000\u0000\u0001\u0000\u0000\u0000\u0000\u0000\u0000`\u0000\u0000\u0018\u0000\u0000\u0000\u0000\u0000\u0004\u0000\u0001\u0000\u0001\u0007\u0080\u00048?\u00f0\u0000\u0000\u0000\u0000\u0000\u0000?\u00f0\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u00ff\u00ff\u00ff\u00ffLIST\u0000\u0000\u0001\u0084tdsptdot\u0000\u0000\u0000\u0004\u00ff\u00ff\u00ff\u00fftdpl\u0000\u0000\u0000\u0004\u0000\u0000\u0000\u0005LIST\u0000\u0000\u0000@tdsitdix\u0000\u0000\u0000\u0004\u00ff\u00ff\u00ff\u00fftdmn\u0000\u0000\u0000(ADBE Root Vectors Group\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000LIST\u0000\u0000\u0000@tdsitdix\u0000\u0000\u0000\u0004\u0000\u0000\u0000\u0000tdmn\u0000\u0000\u0000(ADBE Vector Group\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000LIST\u0000\u0000\u0000@tdsitdix\u0000\u0000\u0000\u0004\u00ff\u00ff\u00ff\u00fftdmn\u0000\u0000\u0000(ADBE Vectors Group\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000LIST\u0000\u0000\u0000@tdsitdix\u0000\u0000\u0000\u0004\u0000\u0000\u0000\u0002tdmn\u0000\u0000\u0000(ADBE Vector Graphic - G-Fill\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000LIST\u0000\u0000\u0000@tdsitdix\u0000\u0000\u0000\u0004\u00ff\u00ff\u00ff\u00fftdmn\u0000\u0000\u0000(ADBE Vector Grad Colors\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000tdsn\u0000\u0000\u0000\u0007Colors\u0000\u0000LIST\u0000\u0000\u0000dtdsptdot\u0000\u0000\u0000\u0004\u00ff\u00ff\u00ff\u00fftdpl\u0000\u0000\u0000\u0004\u0000\u0000\u0000\u0001LIST\u0000\u0000\u0000@tdsitdix\u0000\u0000\u0000\u0004\u00ff\u00ff\u00ff\u00fftdmn\u0000\u0000\u0000(ADBE End of path sentinel\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000LIST\u0000\u0000 \u00fcGCstLIST\u0000\u0000\u0000\u00b0tdbstdsb\u0000\u0000\u0000\u0004\u0000\u0000\u0000\u0001tdsn\u0000\u0000\u0000\u0007Colors\u0000\u0000tdb4\u0000\u0000\u0000|\u00db\u0099\u0000\u0001\u0000\u0007\u0000\u0000\u00ff\u00ff\u00ff\u00ff\u0000\u0000`\u0000?\u001a6\u00e2\u00eb\u001cC-?\u00f0\u0000\u0000\u0000\u0000\u0000\u0000?\u00f0\u0000\u0000\u0000\u0000\u0000\u0000?\u00f0\u0000\u0000\u0000\u0000\u0000\u0000?\u00f0\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0001\u0000\b\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0001\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000cdat\u0000\u0000\u0000\u0004\u0000\u0000\u0000\u0000LIST\u0000\u0000 8GCkyUtf8\u0000\u0000 ,<?xml version='1.0'?>\n<prop.map version='4'>\n<prop.list>\n<prop.pair>\n<key>Gradient Color Data</key>\n<prop.list>\n<prop.pair>\n<key>Alpha Stops</key>\n<prop.list>\n<prop.pair>\n<key>Stops List</key>\n<prop.list>\n<prop.pair>\n<key>Stop-0</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_0_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-1</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_1_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-2</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_2_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-3</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_3_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-4</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_4_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-5</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_5_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-6</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_6_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-7</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_7_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-8</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_8_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-9</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_9_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-10</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_10_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-11</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_11_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-12</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_12_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-13</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_13_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-14</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_14_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-15</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_15_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stops Size</key>\n<int type='unsigned' size='32'>16</int>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Color Stops</key>\n<prop.list>\n<prop.pair>\n<key>Stops List</key>\n<prop.list>\n<prop.pair>\n<key>Stop-0</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_0_COLOR\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-1</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_1_COLOR\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-2</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_2_COLOR\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-3</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_3_COLOR\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-4</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_4_COLOR\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-5</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_5_COLOR\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-6</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_6_COLOR\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-7</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_7_COLOR\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-8</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_8_COLOR\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-9</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_9_COLOR\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-10</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_10_COLOR\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-11</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_11_COLOR\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-12</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_12_COLOR\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-13</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_13_COLOR\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-14</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_14_COLOR\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-15</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_15_COLOR\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stops Size</key>\n<int type='unsigned' size='32'>16</int>\n</prop.pair>\n</prop.list>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Gradient Colors</key>\n<string>1.0</string>\n</prop.pair>\n</prop.list>\n</prop.map>\n<?xpacket begin=\"\u00ef\u00bb\u00bf\" id=\"W5M0MpCehiHzreSzNTczkc9d\"?>\n<x:xmpmeta xmlns:x=\"adobe:ns:meta/\" x:xmptk=\"Adobe XMP Core 5.6-c014 79.156821, 2014/08/29-03:07:50        \">\n   <rdf:RDF xmlns:rdf=\"http://www.w3.org/1999/02/22-rdf-syntax-ns#\">\n      <rdf:Description rdf:about=\"\"\n            xmlns:dc=\"http://purl.org/dc/elements/1.1/\"\n            xmlns:xmp=\"http://ns.adobe.com/xap/1.0/\"\n            xmlns:xmpMM=\"http://ns.adobe.com/xap/1.0/mm/\"\n            xmlns:stEvt=\"http://ns.adobe.com/xap/1.0/sType/ResourceEvent#\">\n         <dc:format>application/vnd.adobe.aftereffects.preset-animation</dc:format>\n         <xmp:CreatorTool>Adobe After Effects CC 2014 (Macintosh)</xmp:CreatorTool>\n         <xmp:CreateDate>2018-01-20T12:34:50-05:00</xmp:CreateDate>\n         <xmp:MetadataDate>2018-01-20T12:34:50-05:00</xmp:MetadataDate>\n         <xmp:ModifyDate>2018-01-20T12:34:50-05:00</xmp:ModifyDate>\n         <xmpMM:InstanceID>xmp.iid:9f2e7e7b-65a7-49aa-beb9-509e3e6907bd</xmpMM:InstanceID>\n         <xmpMM:DocumentID>xmp.did:9f2e7e7b-65a7-49aa-beb9-509e3e6907bd</xmpMM:DocumentID>\n         <xmpMM:OriginalDocumentID>xmp.did:9f2e7e7b-65a7-49aa-beb9-509e3e6907bd</xmpMM:OriginalDocumentID>\n         <xmpMM:History>\n            <rdf:Seq>\n               <rdf:li rdf:parseType=\"Resource\">\n                  <stEvt:action>created</stEvt:action>\n                  <stEvt:instanceID>xmp.iid:9f2e7e7b-65a7-49aa-beb9-509e3e6907bd</stEvt:instanceID>\n                  <stEvt:when>2018-01-20T12:34:50-05:00</stEvt:when>\n                  <stEvt:softwareAgent>Adobe After Effects CC 2014 (Macintosh)</stEvt:softwareAgent>\n               </rdf:li>\n            </rdf:Seq>\n         </xmpMM:History>\n      </rdf:Description>\n   </rdf:RDF>\n</x:xmpmeta>\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n<?xpacket end=\"w\"?>\n",
		24: "RIFX\x00\x00(PFaFXhead\x00\x00\x00\x10\x00\x00\x00\x03\x00\x00\x00]\x00\x00\x00+\x00\x00\x00\x00LIST\x00\x00(,bescbeso\x00\x00\x008\x00\x00\x00\x01\x00\x00\x00\x01\x00\x00\x00\x00\x00\x00x\x00\x00<\x00\x00\x00\x00\x00\x04\x00\x01\x00\x01\x02\x00\x02\x00?\xf0\x00\x00\x00\x00\x00\x00?\xf0\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\xff\xff\xff\xffLIST\x00\x00\x01\x84tdsptdot\x00\x00\x00\x04\xff\xff\xff\xfftdpl\x00\x00\x00\x04\x00\x00\x00\x05LIST\x00\x00\x00@tdsitdix\x00\x00\x00\x04\xff\xff\xff\xfftdmn\x00\x00\x00(ADBE Root Vectors Group\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00LIST\x00\x00\x00@tdsitdix\x00\x00\x00\x04\x00\x00\x00\x00tdmn\x00\x00\x00(ADBE Vector Group\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00LIST\x00\x00\x00@tdsitdix\x00\x00\x00\x04\xff\xff\xff\xfftdmn\x00\x00\x00(ADBE Vectors Group\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00LIST\x00\x00\x00@tdsitdix\x00\x00\x00\x04\x00\x00\x00\x01tdmn\x00\x00\x00(ADBE Vector Graphic - G-Fill\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00LIST\x00\x00\x00@tdsitdix\x00\x00\x00\x04\xff\xff\xff\xfftdmn\x00\x00\x00(ADBE Vector Grad Colors\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00tdsn\x00\x00\x00\x0eUtf8\x00\x00\x00\x06ColorsLIST\x00\x00\x00dtdsptdot\x00\x00\x00\x04\xff\xff\xff\xfftdpl\x00\x00\x00\x04\x00\x00\x00\x01LIST\x00\x00\x00@tdsitdix\x00\x00\x00\x04\xff\xff\xff\xfftdmn\x00\x00\x00(ADBE End of path sentinel\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00LIST\x00\x00%\xd2GCstLIST\x00\x00\x00\xb6tdbstdsb\x00\x00\x00\x04\x00\x00\x00\x01tdsn\x00\x00\x00\x0eUtf8\x00\x00\x00\x06Colorstdb4\x00\x00\x00|\xdb\x99\x00\x01\x00\x07\x00\x00\xff\xff\xff\xff\x00\x00x\x00?\x1a6\xe2\xeb\x1cC-?\xf0\x00\x00\x00\x00\x00\x00?\xf0\x00\x00\x00\x00\x00\x00?\xf0\x00\x00\x00\x00\x00\x00?\xf0\x00\x00\x00\x00\x00\x00\x00\x01\x00\x08\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x01\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00cdat\x00\x00\x00\x04\x00\x00\x00\x00LIST\x00\x00%\x08GCkyUtf8\x00\x00$\xfc<?xml version='1.0'?>\n<prop.map version='4'>\n<prop.list>\n<prop.pair>\n<key>Gradient Color Data</key>\n<prop.list>\n<prop.pair>\n<key>Alpha Stops</key>\n<prop.list>\n<prop.pair>\n<key>Stops List</key>\n<prop.list>\n<prop.pair>\n<key>Stop-0</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_0_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-1</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_1_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-10</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_10_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-11</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_11_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-12</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_12_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-13</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_13_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-14</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_14_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-15</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_15_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-16</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_16_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-17</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_17_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-18</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_18_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-19</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_19_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-2</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_2_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-20</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_20_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-21</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_21_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-22</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_22_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-23</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_23_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-3</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_3_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-4</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_4_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-5</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_5_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-6</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_6_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-7</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_7_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-8</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_8_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-9</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_9_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stops Size</key>\n<int type='unsigned' size='32'>24</int>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Color Stops</key>\n<prop.list>\n<prop.pair>\n<key>Stops List</key>\n<prop.list>\n<prop.pair>\n<key>Stop-0</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_0_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-1</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_1_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-10</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_10_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-11</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_11_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-12</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_12_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-13</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_13_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-14</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_14_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-15</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_15_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-16</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_16_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-17</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_17_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-18</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_18_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-19</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_19_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-2</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_2_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-20</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_20_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-21</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_21_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-22</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_22_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-23</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_23_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-3</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_3_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-4</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_4_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-5</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_5_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-6</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_6_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-7</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_7_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-8</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_8_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-9</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_9_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stops Size</key>\n<int type='unsigned' size='32'>24</int>\n</prop.pair>\n</prop.list>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Gradient Colors</key>\n<string>1.0</string>\n</prop.pair>\n</prop.list>\n</prop.map>\n<?xpacket begin=\"\xef\xbb\xbf\" id=\"W5M0MpCehiHzreSzNTczkc9d\"?>\n<x:xmpmeta xmlns:x=\"adobe:ns:meta/\" x:xmptk=\"Adobe XMP Core 5.6-c014 79.156821, 2014/08/29-03:07:50        \">\n   <rdf:RDF xmlns:rdf=\"http://www.w3.org/1999/02/22-rdf-syntax-ns#\">\n      <rdf:Description rdf:about=\"\"\n            xmlns:dc=\"http://purl.org/dc/elements/1.1/\"\n            xmlns:xmp=\"http://ns.adobe.com/xap/1.0/\"\n            xmlns:xmpMM=\"http://ns.adobe.com/xap/1.0/mm/\"\n            xmlns:stEvt=\"http://ns.adobe.com/xap/1.0/sType/ResourceEvent#\">\n         <dc:format>application/vnd.adobe.aftereffects.preset-animation</dc:format>\n         <xmp:CreatorTool>Adobe After Effects CC 2014 (Macintosh)</xmp:CreatorTool>\n         <xmp:CreateDate>2018-01-20T12:34:50-05:00</xmp:CreateDate>\n         <xmp:MetadataDate>2018-01-20T12:34:50-05:00</xmp:MetadataDate>\n         <xmp:ModifyDate>2018-01-20T12:34:50-05:00</xmp:ModifyDate>\n         <xmpMM:InstanceID>xmp.iid:9f2e7e7b-65a7-49aa-beb9-509e3e6907bd</xmpMM:InstanceID>\n         <xmpMM:DocumentID>xmp.did:9f2e7e7b-65a7-49aa-beb9-509e3e6907bd</xmpMM:DocumentID>\n         <xmpMM:OriginalDocumentID>xmp.did:9f2e7e7b-65a7-49aa-beb9-509e3e6907bd</xmpMM:OriginalDocumentID>\n         <xmpMM:History>\n            <rdf:Seq>\n               <rdf:li rdf:parseType=\"Resource\">\n                  <stEvt:action>created</stEvt:action>\n                  <stEvt:instanceID>xmp.iid:9f2e7e7b-65a7-49aa-beb9-509e3e6907bd</stEvt:instanceID>\n                  <stEvt:when>2018-01-20T12:34:50-05:00</stEvt:when>\n                  <stEvt:softwareAgent>Adobe After Effects CC 2014 (Macintosh)</stEvt:softwareAgent>\n               </rdf:li>\n            </rdf:Seq>\n         </xmpMM:History>\n      </rdf:Description>\n   </rdf:RDF>\n</x:xmpmeta>\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n<?xpacket end=\"w\"?>\n",
		32: "RIFX\x00\x003\xc8FaFXhead\x00\x00\x00\x10\x00\x00\x00\x03\x00\x00\x00]\x00\x00\x00+\x00\x00\x00\x00LIST\x00\x003\xa4bescbeso\x00\x00\x008\x00\x00\x00\x01\x00\x00\x00\x01\x00\x00\x00\x00\x00\x00x\x00\x00<\x00\x00\x00\x00\x00\x04\x00\x01\x00\x01\x02\x00\x02\x00?\xf0\x00\x00\x00\x00\x00\x00?\xf0\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\xff\xff\xff\xffLIST\x00\x00\x01\x84tdsptdot\x00\x00\x00\x04\xff\xff\xff\xfftdpl\x00\x00\x00\x04\x00\x00\x00\x05LIST\x00\x00\x00@tdsitdix\x00\x00\x00\x04\xff\xff\xff\xfftdmn\x00\x00\x00(ADBE Root Vectors Group\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00LIST\x00\x00\x00@tdsitdix\x00\x00\x00\x04\x00\x00\x00\x00tdmn\x00\x00\x00(ADBE Vector Group\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00LIST\x00\x00\x00@tdsitdix\x00\x00\x00\x04\xff\xff\xff\xfftdmn\x00\x00\x00(ADBE Vectors Group\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00LIST\x00\x00\x00@tdsitdix\x00\x00\x00\x04\x00\x00\x00\x01tdmn\x00\x00\x00(ADBE Vector Graphic - G-Fill\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00LIST\x00\x00\x00@tdsitdix\x00\x00\x00\x04\xff\xff\xff\xfftdmn\x00\x00\x00(ADBE Vector Grad Colors\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00tdsn\x00\x00\x00\x0eUtf8\x00\x00\x00\x06ColorsLIST\x00\x00\x00dtdsptdot\x00\x00\x00\x04\xff\xff\xff\xfftdpl\x00\x00\x00\x04\x00\x00\x00\x01LIST\x00\x00\x00@tdsitdix\x00\x00\x00\x04\xff\xff\xff\xfftdmn\x00\x00\x00(ADBE End of path sentinel\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00LIST\x00\x001JGCstLIST\x00\x00\x00\xb6tdbstdsb\x00\x00\x00\x04\x00\x00\x00\x01tdsn\x00\x00\x00\x0eUtf8\x00\x00\x00\x06Colorstdb4\x00\x00\x00|\xdb\x99\x00\x01\x00\x07\x00\x00\xff\xff\xff\xff\x00\x00x\x00?\x1a6\xe2\xeb\x1cC-?\xf0\x00\x00\x00\x00\x00\x00?\xf0\x00\x00\x00\x00\x00\x00?\xf0\x00\x00\x00\x00\x00\x00?\xf0\x00\x00\x00\x00\x00\x00\x00\x01\x00\x08\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x01\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00cdat\x00\x00\x00\x04\x00\x00\x00\x00LIST\x00\x000\x80GCkyUtf8\x00\x000t<?xml version='1.0'?>\n<prop.map version='4'>\n<prop.list>\n<prop.pair>\n<key>Gradient Color Data</key>\n<prop.list>\n<prop.pair>\n<key>Alpha Stops</key>\n<prop.list>\n<prop.pair>\n<key>Stops List</key>\n<prop.list>\n<prop.pair>\n<key>Stop-0</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_0_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-1</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_1_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-10</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_10_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-11</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_11_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-12</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_12_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-13</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_13_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-14</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_14_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-15</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_15_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-16</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_16_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-17</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_17_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-18</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_18_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-19</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_19_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-2</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_2_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-20</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_20_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-21</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_21_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-22</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_22_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-23</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_23_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-24</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_24_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-25</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_25_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-26</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_26_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-27</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_27_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-28</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_28_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-29</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_29_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-3</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_3_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-30</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_30_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-31</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_31_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-4</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_4_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-5</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_5_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-6</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_6_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-7</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_7_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-8</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_8_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-9</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_9_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stops Size</key>\n<int type='unsigned' size='32'>32</int>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Color Stops</key>\n<prop.list>\n<prop.pair>\n<key>Stops List</key>\n<prop.list>\n<prop.pair>\n<key>Stop-0</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_0_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-1</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_1_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-10</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_10_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-11</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_11_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-12</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_12_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-13</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_13_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-14</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_14_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-15</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_15_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-16</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_16_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-17</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_17_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-18</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_18_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-19</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_19_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-2</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_2_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-20</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_20_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-21</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_21_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-22</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_22_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-23</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_23_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-24</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_24_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-25</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_25_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-26</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_26_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-27</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_27_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-28</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_28_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-29</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_29_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-3</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_3_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-30</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_30_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-31</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_31_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-4</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_4_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-5</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_5_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-6</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_6_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-7</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_7_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-8</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_8_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-9</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_9_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stops Size</key>\n<int type='unsigned' size='32'>32</int>\n</prop.pair>\n</prop.list>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Gradient Colors</key>\n<string>1.0</string>\n</prop.pair>\n</prop.list>\n</prop.map>\n<?xpacket begin=\"\xef\xbb\xbf\" id=\"W5M0MpCehiHzreSzNTczkc9d\"?>\n<x:xmpmeta xmlns:x=\"adobe:ns:meta/\" x:xmptk=\"Adobe XMP Core 5.6-c014 79.156821, 2014/08/29-03:07:50        \">\n   <rdf:RDF xmlns:rdf=\"http://www.w3.org/1999/02/22-rdf-syntax-ns#\">\n      <rdf:Description rdf:about=\"\"\n            xmlns:dc=\"http://purl.org/dc/elements/1.1/\"\n            xmlns:xmp=\"http://ns.adobe.com/xap/1.0/\"\n            xmlns:xmpMM=\"http://ns.adobe.com/xap/1.0/mm/\"\n            xmlns:stEvt=\"http://ns.adobe.com/xap/1.0/sType/ResourceEvent#\">\n         <dc:format>application/vnd.adobe.aftereffects.preset-animation</dc:format>\n         <xmp:CreatorTool>Adobe After Effects CC 2014 (Macintosh)</xmp:CreatorTool>\n         <xmp:CreateDate>2018-01-20T12:34:50-05:00</xmp:CreateDate>\n         <xmp:MetadataDate>2018-01-20T12:34:50-05:00</xmp:MetadataDate>\n         <xmp:ModifyDate>2018-01-20T12:34:50-05:00</xmp:ModifyDate>\n         <xmpMM:InstanceID>xmp.iid:9f2e7e7b-65a7-49aa-beb9-509e3e6907bd</xmpMM:InstanceID>\n         <xmpMM:DocumentID>xmp.did:9f2e7e7b-65a7-49aa-beb9-509e3e6907bd</xmpMM:DocumentID>\n         <xmpMM:OriginalDocumentID>xmp.did:9f2e7e7b-65a7-49aa-beb9-509e3e6907bd</xmpMM:OriginalDocumentID>\n         <xmpMM:History>\n            <rdf:Seq>\n               <rdf:li rdf:parseType=\"Resource\">\n                  <stEvt:action>created</stEvt:action>\n                  <stEvt:instanceID>xmp.iid:9f2e7e7b-65a7-49aa-beb9-509e3e6907bd</stEvt:instanceID>\n                  <stEvt:when>2018-01-20T12:34:50-05:00</stEvt:when>\n                  <stEvt:softwareAgent>Adobe After Effects CC 2014 (Macintosh)</stEvt:softwareAgent>\n               </rdf:li>\n            </rdf:Seq>\n         </xmpMM:History>\n      </rdf:Description>\n   </rdf:RDF>\n</x:xmpmeta>\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n<?xpacket end=\"w\"?>\n",
		50: "RIFX\x00\x00M\x96FaFXhead\x00\x00\x00\x10\x00\x00\x00\x03\x00\x00\x00]\x00\x00\x00+\x00\x00\x00\x00LIST\x00\x00Mrbescbeso\x00\x00\x008\x00\x00\x00\x01\x00\x00\x00\x01\x00\x00\x00\x00\x00\x00x\x00\x00<\x00\x00\x00\x00\x00\x04\x00\x01\x00\x01\x02\x00\x02\x00?\xf0\x00\x00\x00\x00\x00\x00?\xf0\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\xff\xff\xff\xffLIST\x00\x00\x01\x84tdsptdot\x00\x00\x00\x04\xff\xff\xff\xfftdpl\x00\x00\x00\x04\x00\x00\x00\x05LIST\x00\x00\x00@tdsitdix\x00\x00\x00\x04\xff\xff\xff\xfftdmn\x00\x00\x00(ADBE Root Vectors Group\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00LIST\x00\x00\x00@tdsitdix\x00\x00\x00\x04\x00\x00\x00\x00tdmn\x00\x00\x00(ADBE Vector Group\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00LIST\x00\x00\x00@tdsitdix\x00\x00\x00\x04\xff\xff\xff\xfftdmn\x00\x00\x00(ADBE Vectors Group\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00LIST\x00\x00\x00@tdsitdix\x00\x00\x00\x04\x00\x00\x00\x01tdmn\x00\x00\x00(ADBE Vector Graphic - G-Fill\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00LIST\x00\x00\x00@tdsitdix\x00\x00\x00\x04\xff\xff\xff\xfftdmn\x00\x00\x00(ADBE Vector Grad Colors\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00tdsn\x00\x00\x00\x0eUtf8\x00\x00\x00\x06ColorsLIST\x00\x00\x00dtdsptdot\x00\x00\x00\x04\xff\xff\xff\xfftdpl\x00\x00\x00\x04\x00\x00\x00\x01LIST\x00\x00\x00@tdsitdix\x00\x00\x00\x04\xff\xff\xff\xfftdmn\x00\x00\x00(ADBE End of path sentinel\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00LIST\x00\x00K\x18GCstLIST\x00\x00\x00\xb6tdbstdsb\x00\x00\x00\x04\x00\x00\x00\x01tdsn\x00\x00\x00\x0eUtf8\x00\x00\x00\x06Colorstdb4\x00\x00\x00|\xdb\x99\x00\x01\x00\x07\x00\x00\xff\xff\xff\xff\x00\x00x\x00?\x1a6\xe2\xeb\x1cC-?\xf0\x00\x00\x00\x00\x00\x00?\xf0\x00\x00\x00\x00\x00\x00?\xf0\x00\x00\x00\x00\x00\x00?\xf0\x00\x00\x00\x00\x00\x00\x00\x01\x00\x08\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x01\x01\x00\x01\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00cdat\x00\x00\x00\x04\x00\x00\x00\x00LIST\x00\x00JNGCkyUtf8\x00\x00JB<?xml version='1.0'?>\n<prop.map version='4'>\n<prop.list>\n<prop.pair>\n<key>Gradient Color Data</key>\n<prop.list>\n<prop.pair>\n<key>Alpha Stops</key>\n<prop.list>\n<prop.pair>\n<key>Stops List</key>\n<prop.list>\n<prop.pair>\n<key>Stop-0</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_0_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-1</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_1_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-10</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_10_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-11</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_11_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-12</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_12_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-13</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_13_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-14</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_14_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-15</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_15_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-16</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_16_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-17</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_17_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-18</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_18_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-19</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_19_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-2</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_2_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-20</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_20_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-21</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_21_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-22</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_22_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-23</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_23_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-24</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_24_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-25</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_25_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-26</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_26_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-27</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_27_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-28</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_28_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-29</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_29_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-3</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_3_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-30</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_30_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-31</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_31_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-32</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_32_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-33</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_33_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-34</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_34_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-35</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_35_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-36</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_36_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-37</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_37_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-38</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_38_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-39</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_39_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-4</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_4_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-40</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_40_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-41</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_41_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-42</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_42_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-43</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_43_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-44</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_44_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-45</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_45_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-46</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_46_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-47</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_47_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-48</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_48_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-49</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_49_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-5</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_5_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-6</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_6_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-7</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_7_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-8</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_8_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-9</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\nSTOP_9_POSITION\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stops Size</key>\n<int type='unsigned' size='32'>50</int>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Color Stops</key>\n<prop.list>\n<prop.pair>\n<key>Stops List</key>\n<prop.list>\n<prop.pair>\n<key>Stop-0</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_0_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-1</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_1_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-10</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_10_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-11</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_11_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-12</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_12_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-13</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_13_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-14</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_14_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-15</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_15_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-16</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_16_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-17</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_17_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-18</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_18_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-19</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_19_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-2</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_2_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-20</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_20_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-21</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_21_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-22</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_22_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-23</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_23_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-24</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_24_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-25</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_25_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-26</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_26_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-27</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_27_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-28</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_28_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-29</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_29_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-3</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_3_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-30</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_30_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-31</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_31_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-32</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_32_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-33</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_33_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-34</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_34_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-35</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_35_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-36</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_36_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-37</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_37_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-38</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_38_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-39</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_39_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-4</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_4_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-40</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_40_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-41</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_41_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-42</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_42_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-43</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_43_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-44</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_44_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-45</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_45_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-46</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_46_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-47</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_47_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-48</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_48_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-49</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_49_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-5</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_5_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-6</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_6_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-7</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_7_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-8</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_8_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-9</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\nSTOP_9_COLOR\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stops Size</key>\n<int type='unsigned' size='32'>50</int>\n</prop.pair>\n</prop.list>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Gradient Colors</key>\n<string>1.0</string>\n</prop.pair>\n</prop.list>\n</prop.map>\n<?xpacket begin=\"\xef\xbb\xbf\" id=\"W5M0MpCehiHzreSzNTczkc9d\"?>\n<x:xmpmeta xmlns:x=\"adobe:ns:meta/\" x:xmptk=\"Adobe XMP Core 5.6-c014 79.156821, 2014/08/29-03:07:50        \">\n   <rdf:RDF xmlns:rdf=\"http://www.w3.org/1999/02/22-rdf-syntax-ns#\">\n      <rdf:Description rdf:about=\"\"\n            xmlns:dc=\"http://purl.org/dc/elements/1.1/\"\n            xmlns:xmp=\"http://ns.adobe.com/xap/1.0/\"\n            xmlns:xmpMM=\"http://ns.adobe.com/xap/1.0/mm/\"\n            xmlns:stEvt=\"http://ns.adobe.com/xap/1.0/sType/ResourceEvent#\">\n         <dc:format>application/vnd.adobe.aftereffects.preset-animation</dc:format>\n         <xmp:CreatorTool>Adobe After Effects CC 2014 (Macintosh)</xmp:CreatorTool>\n         <xmp:CreateDate>2018-01-20T12:34:50-05:00</xmp:CreateDate>\n         <xmp:MetadataDate>2018-01-20T12:34:50-05:00</xmp:MetadataDate>\n         <xmp:ModifyDate>2018-01-20T12:34:50-05:00</xmp:ModifyDate>\n         <xmpMM:InstanceID>xmp.iid:9f2e7e7b-65a7-49aa-beb9-509e3e6907bd</xmpMM:InstanceID>\n         <xmpMM:DocumentID>xmp.did:9f2e7e7b-65a7-49aa-beb9-509e3e6907bd</xmpMM:DocumentID>\n         <xmpMM:OriginalDocumentID>xmp.did:9f2e7e7b-65a7-49aa-beb9-509e3e6907bd</xmpMM:OriginalDocumentID>\n         <xmpMM:History>\n            <rdf:Seq>\n               <rdf:li rdf:parseType=\"Resource\">\n                  <stEvt:action>created</stEvt:action>\n                  <stEvt:instanceID>xmp.iid:9f2e7e7b-65a7-49aa-beb9-509e3e6907bd</stEvt:instanceID>\n                  <stEvt:when>2018-01-20T12:34:50-05:00</stEvt:when>\n                  <stEvt:softwareAgent>Adobe After Effects CC 2014 (Macintosh)</stEvt:softwareAgent>\n               </rdf:li>\n            </rdf:Seq>\n         </xmpMM:History>\n      </rdf:Description>\n   </rdf:RDF>\n</x:xmpmeta>\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n<?xpacket end=\"w\"?>\n"
	};
	gradientPresetBinaries[20] = "RIFX\u0000\u0000/zFaFXhead\u0000\u0000\u0000\u0010\u0000\u0000\u0000\u0003\u0000\u0000\u0000]\u0000\u0000\u0000+\u0000\u0000\u0000\u0000LIST\u0000\u0000/Vbescbeso\u0000\u0000\u00008\u0000\u0000\u0000\u0001\u0000\u0000\u0000\u0001\u0000\u0000\u0000\u0000\u0000\u0000x\u0000\u0000<\u0000\u0000\u0000\u0000\u0000\u0004\u0000\u0001\u0000\u0001\u0002\u0000\u0002\u0000?\u00f0\u0000\u0000\u0000\u0000\u0000\u0000?\u00f0\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u00ff\u00ff\u00ff\u00ffLIST\u0000\u0000\u0001\u0084tdsptdot\u0000\u0000\u0000\u0004\u00ff\u00ff\u00ff\u00fftdpl\u0000\u0000\u0000\u0004\u0000\u0000\u0000\u0005LIST\u0000\u0000\u0000@tdsitdix\u0000\u0000\u0000\u0004\u00ff\u00ff\u00ff\u00fftdmn\u0000\u0000\u0000(ADBE Root Vectors Group\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000LIST\u0000\u0000\u0000@tdsitdix\u0000\u0000\u0000\u0004\u0000\u0000\u0000\u0000tdmn\u0000\u0000\u0000(ADBE Vector Group\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000LIST\u0000\u0000\u0000@tdsitdix\u0000\u0000\u0000\u0004\u00ff\u00ff\u00ff\u00fftdmn\u0000\u0000\u0000(ADBE Vectors Group\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000LIST\u0000\u0000\u0000@tdsitdix\u0000\u0000\u0000\u0004\u0000\u0000\u0000\u0001tdmn\u0000\u0000\u0000(ADBE Vector Graphic - G-Fill\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000LIST\u0000\u0000\u0000@tdsitdix\u0000\u0000\u0000\u0004\u00ff\u00ff\u00ff\u00fftdmn\u0000\u0000\u0000(ADBE Vector Grad Colors\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000tdsn\u0000\u0000\u0000\u000eUtf8\u0000\u0000\u0000\u0006ColorsLIST\u0000\u0000\u0000dtdsptdot\u0000\u0000\u0000\u0004\u00ff\u00ff\u00ff\u00fftdpl\u0000\u0000\u0000\u0004\u0000\u0000\u0000\u0001LIST\u0000\u0000\u0000@tdsitdix\u0000\u0000\u0000\u0004\u00ff\u00ff\u00ff\u00fftdmn\u0000\u0000\u0000(ADBE End of path sentinel\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000LIST\u0000\u0000,\u00fcGCstLIST\u0000\u0000\u0000\u00b6tdbstdsb\u0000\u0000\u0000\u0004\u0000\u0000\u0000\u0001tdsn\u0000\u0000\u0000\u000eUtf8\u0000\u0000\u0000\u0006Colorstdb4\u0000\u0000\u0000|\u00db\u0099\u0000\u0001\u0000\u0007\u0000\u0000\u00ff\u00ff\u00ff\u00ff\u0000\u0000x\u0000?\u001a6\u00e2\u00eb\u001cC-?\u00f0\u0000\u0000\u0000\u0000\u0000\u0000?\u00f0\u0000\u0000\u0000\u0000\u0000\u0000?\u00f0\u0000\u0000\u0000\u0000\u0000\u0000?\u00f0\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0001\u0000\b\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0001\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000cdat\u0000\u0000\u0000\u0004\u0000\u0000\u0000\u0000LIST\u0000\u0000,2GCkyUtf8\u0000\u0000,&<?xml version='1.0'?>\n<prop.map version='4'>\n<prop.list>\n<prop.pair>\n<key>Gradient Color Data</key>\n<prop.list>\n<prop.pair>\n<key>Alpha Stops</key>\n<prop.list>\n<prop.pair>\n<key>Stops List</key>\n<prop.list>\n<prop.pair>\n<key>Stop-0</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>0</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-1</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>0.052632</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-10</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>0.52631599</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-11</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>0.57894701</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-12</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>0.63157898</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-13</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>0.68421102</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-14</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>0.73684198</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-15</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>0.78947401</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-16</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>0.84210497</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-17</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>0.89473701</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-18</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>0.94736803</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-19</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>1</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-2</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>0.105263</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-3</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>0.157895</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-4</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>0.210526</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-5</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>0.26315799</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-6</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>0.31578901</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-7</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>0.36842099</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-8</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>0.42105299</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-9</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>0.47368401</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stops Size</key>\n<int type='unsigned' size='32'>20</int>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Color Stops</key>\n<prop.list>\n<prop.pair>\n<key>Stops List</key>\n<prop.list>\n<prop.pair>\n<key>Stop-0</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>0</float>\n<float>0.5</float>\n<float>0.90200001</float>\n<float>0.23100001</float>\n<float>0.27500001</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-1</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>0.052632</float>\n<float>0.5</float>\n<float>0.95700002</float>\n<float>0.447</float>\n<float>0.141</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-10</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>0.52631599</float>\n<float>0.5</float>\n<float>0.149</float>\n<float>0.50999999</float>\n<float>0.60799998</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-11</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>0.57894701</float>\n<float>0.5</float>\n<float>0.122</float>\n<float>0.38</float>\n<float>0.68199998</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-12</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>0.63157898</float>\n<float>0.5</float>\n<float>0.19599999</float>\n<float>0.28999999</float>\n<float>0.75700003</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-13</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>0.68421102</float>\n<float>0.5</float>\n<float>0.31400001</float>\n<float>0.255</float>\n<float>0.80400002</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-14</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>0.73684198</float>\n<float>0.5</float>\n<float>0.46700001</float>\n<float>0.23899999</float>\n<float>0.82700002</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-15</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>0.78947401</float>\n<float>0.5</float>\n<float>0.63499999</float>\n<float>0.22400001</float>\n<float>0.78799999</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-16</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>0.84210497</float>\n<float>0.5</float>\n<float>0.78799999</float>\n<float>0.22</float>\n<float>0.671</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-17</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>0.89473701</float>\n<float>0.5</float>\n<float>0.898</float>\n<float>0.271</float>\n<float>0.498</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-18</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>0.94736803</float>\n<float>0.5</float>\n<float>0.96499997</float>\n<float>0.447</float>\n<float>0.31799999</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-19</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>1</float>\n<float>0.5</float>\n<float>0.99199998</float>\n<float>0.745</float>\n<float>0.18000001</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-2</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>0.105263</float>\n<float>0.5</float>\n<float>0.98799998</float>\n<float>0.67799997</float>\n<float>0.093999997</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-3</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>0.157895</float>\n<float>0.5</float>\n<float>0.99599999</float>\n<float>0.847</float>\n<float>0.125</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-4</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>0.210526</float>\n<float>0.5</float>\n<float>0.98000002</float>\n<float>0.95700002</float>\n<float>0.23100001</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-5</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>0.26315799</float>\n<float>0.5</float>\n<float>0.89399999</float>\n<float>0.97299999</float>\n<float>0.36500001</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-6</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>0.31578901</float>\n<float>0.5</float>\n<float>0.73699999</float>\n<float>0.92500001</float>\n<float>0.44299999</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-7</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>0.36842099</float>\n<float>0.5</float>\n<float>0.54100001</float>\n<float>0.85100001</float>\n<float>0.47799999</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-8</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>0.42105299</float>\n<float>0.5</float>\n<float>0.35299999</float>\n<float>0.76099998</float>\n<float>0.50999999</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-9</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>0.47368401</float>\n<float>0.5</float>\n<float>0.204</float>\n<float>0.639</float>\n<float>0.55299997</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stops Size</key>\n<int type='unsigned' size='32'>20</int>\n</prop.pair>\n</prop.list>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Gradient Colors</key>\n<string>1.0</string>\n</prop.pair>\n</prop.list>\n</prop.map>\n<?xpacket begin=\"\u00ef\u00bb\u00bf\" id=\"W5M0MpCehiHzreSzNTczkc9d\"?>\n<x:xmpmeta xmlns:x=\"adobe:ns:meta/\" x:xmptk=\"Adobe XMP Core 7.1-c000 79.b0f8be9, 2021/12/08-19:11:22        \">\n   <rdf:RDF xmlns:rdf=\"http://www.w3.org/1999/02/22-rdf-syntax-ns#\">\n      <rdf:Description rdf:about=\"\"\n            xmlns:dc=\"http://purl.org/dc/elements/1.1/\"\n            xmlns:xmp=\"http://ns.adobe.com/xap/1.0/\"\n            xmlns:xmpMM=\"http://ns.adobe.com/xap/1.0/mm/\"\n            xmlns:stEvt=\"http://ns.adobe.com/xap/1.0/sType/ResourceEvent#\">\n         <dc:format>application/vnd.adobe.aftereffects.preset-animation</dc:format>\n         <xmp:CreatorTool>Adobe Photoshop 23.2 (20220128.orig.527 28d5e1a)  (Macintosh)</xmp:CreatorTool>\n         <xmp:CreateDate>2026-04-18T06:16:07+03:00</xmp:CreateDate>\n         <xmp:MetadataDate>2026-04-18T06:16:07+03:00</xmp:MetadataDate>\n         <xmp:ModifyDate>2026-04-18T06:16:07+03:00</xmp:ModifyDate>\n         <xmpMM:InstanceID>xmp.iid:d57a2ce0-26e7-4bbc-bcf5-6517a67d2c4e</xmpMM:InstanceID>\n         <xmpMM:DocumentID>xmp.did:d57a2ce0-26e7-4bbc-bcf5-6517a67d2c4e</xmpMM:DocumentID>\n         <xmpMM:OriginalDocumentID>xmp.did:d57a2ce0-26e7-4bbc-bcf5-6517a67d2c4e</xmpMM:OriginalDocumentID>\n         <xmpMM:History>\n            <rdf:Seq>\n               <rdf:li rdf:parseType=\"Resource\">\n                  <stEvt:action>created</stEvt:action>\n                  <stEvt:instanceID>xmp.iid:d57a2ce0-26e7-4bbc-bcf5-6517a67d2c4e</stEvt:instanceID>\n                  <stEvt:when>2026-04-18T06:16:07+03:00</stEvt:when>\n                  <stEvt:softwareAgent>Adobe Photoshop 23.2 (20220128.orig.527 28d5e1a)  (Macintosh)</stEvt:softwareAgent>\n               </rdf:li>\n            </rdf:Seq>\n         </xmpMM:History>\n      </rdf:Description>\n   </rdf:RDF>\n</x:xmpmeta>\n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                           \n<?xpacket end=\"w\"?>";
	gradientPresetBinaries[30] = "RIFX\u0000\u0000DJFaFXhead\u0000\u0000\u0000\u0010\u0000\u0000\u0000\u0003\u0000\u0000\u0000]\u0000\u0000\u0000+\u0000\u0000\u0000\u0000LIST\u0000\u0000D&bescbeso\u0000\u0000\u00008\u0000\u0000\u0000\u0001\u0000\u0000\u0000\u0001\u0000\u0000\u0000\u0000\u0000\u0000x\u0000\u0000<\u0000\u0000\u0000\u0000\u0000\u0004\u0000\u0001\u0000\u0001\u0002\u0000\u0002\u0000?\u00f0\u0000\u0000\u0000\u0000\u0000\u0000?\u00f0\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u00ff\u00ff\u00ff\u00ffLIST\u0000\u0000\u0001\u0084tdsptdot\u0000\u0000\u0000\u0004\u00ff\u00ff\u00ff\u00fftdpl\u0000\u0000\u0000\u0004\u0000\u0000\u0000\u0005LIST\u0000\u0000\u0000@tdsitdix\u0000\u0000\u0000\u0004\u00ff\u00ff\u00ff\u00fftdmn\u0000\u0000\u0000(ADBE Root Vectors Group\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000LIST\u0000\u0000\u0000@tdsitdix\u0000\u0000\u0000\u0004\u0000\u0000\u0000\u0000tdmn\u0000\u0000\u0000(ADBE Vector Group\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000LIST\u0000\u0000\u0000@tdsitdix\u0000\u0000\u0000\u0004\u00ff\u00ff\u00ff\u00fftdmn\u0000\u0000\u0000(ADBE Vectors Group\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000LIST\u0000\u0000\u0000@tdsitdix\u0000\u0000\u0000\u0004\u0000\u0000\u0000\u0001tdmn\u0000\u0000\u0000(ADBE Vector Graphic - G-Fill\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000LIST\u0000\u0000\u0000@tdsitdix\u0000\u0000\u0000\u0004\u00ff\u00ff\u00ff\u00fftdmn\u0000\u0000\u0000(ADBE Vector Grad Colors\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000tdsn\u0000\u0000\u0000\u000eUtf8\u0000\u0000\u0000\u0006ColorsLIST\u0000\u0000\u0000dtdsptdot\u0000\u0000\u0000\u0004\u00ff\u00ff\u00ff\u00fftdpl\u0000\u0000\u0000\u0004\u0000\u0000\u0000\u0001LIST\u0000\u0000\u0000@tdsitdix\u0000\u0000\u0000\u0004\u00ff\u00ff\u00ff\u00fftdmn\u0000\u0000\u0000(ADBE End of path sentinel\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000LIST\u0000\u0000A\u00ccGCstLIST\u0000\u0000\u0000\u00b6tdbstdsb\u0000\u0000\u0000\u0004\u0000\u0000\u0000\u0001tdsn\u0000\u0000\u0000\u000eUtf8\u0000\u0000\u0000\u0006Colorstdb4\u0000\u0000\u0000|\u00db\u0099\u0000\u0001\u0000\u0007\u0000\u0000\u00ff\u00ff\u00ff\u00ff\u0000\u0000x\u0000?\u001a6\u00e2\u00eb\u001cC-?\u00f0\u0000\u0000\u0000\u0000\u0000\u0000?\u00f0\u0000\u0000\u0000\u0000\u0000\u0000?\u00f0\u0000\u0000\u0000\u0000\u0000\u0000?\u00f0\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0001\u0000\b\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0001\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000\u0000cdat\u0000\u0000\u0000\u0004\u0000\u0000\u0000\u0000LIST\u0000\u0000A\u0002GCkyUtf8\u0000\u0000@\u00f6<?xml version='1.0'?>\n<prop.map version='4'>\n<prop.list>\n<prop.pair>\n<key>Gradient Color Data</key>\n<prop.list>\n<prop.pair>\n<key>Alpha Stops</key>\n<prop.list>\n<prop.pair>\n<key>Stops List</key>\n<prop.list>\n<prop.pair>\n<key>Stop-0</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>0</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-1</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>0.034483001</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-10</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>0.34482801</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-11</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>0.37931001</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-12</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>0.413793</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-13</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>0.44827601</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-14</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>0.482759</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-15</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>0.517241</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-16</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>0.55172402</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-17</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>0.58620697</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-18</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>0.62068999</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-19</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>0.65517199</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-2</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>0.068966001</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-20</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>0.68965501</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-21</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>0.72413802</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-22</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>0.75862098</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-23</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>0.79310298</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-24</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>0.827586</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-25</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>0.86206901</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-26</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>0.89655203</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-27</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>0.93103403</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-28</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>0.96551698</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-29</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>1</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-3</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>0.103448</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-4</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>0.137931</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-5</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>0.172414</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-6</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>0.20689701</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-7</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>0.24137899</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-8</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>0.27586201</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-9</key>\n<prop.list>\n<prop.pair>\n<key>Stops Alpha</key>\n<array>\n<array.type><float/></array.type>\n<float>0.31034499</float>\n<float>0.5</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stops Size</key>\n<int type='unsigned' size='32'>30</int>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Color Stops</key>\n<prop.list>\n<prop.pair>\n<key>Stops List</key>\n<prop.list>\n<prop.pair>\n<key>Stop-0</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>0</float>\n<float>0.5</float>\n<float>0.90200001</float>\n<float>0.23100001</float>\n<float>0.27500001</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-1</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>0.034483001</float>\n<float>0.5</float>\n<float>0.92500001</float>\n<float>0.31400001</float>\n<float>0.21600001</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-10</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>0.34482801</float>\n<float>0.5</float>\n<float>0.73299998</float>\n<float>0.95700002</float>\n<float>0.45899999</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-11</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>0.37931001</float>\n<float>0.5</float>\n<float>0.62</float>\n<float>0.87800002</float>\n<float>0.49000001</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-12</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>0.413793</float>\n<float>0.5</float>\n<float>0.50599998</float>\n<float>0.792</float>\n<float>0.52200001</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-13</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>0.44827601</float>\n<float>0.5</float>\n<float>0.39199999</float>\n<float>0.69800001</float>\n<float>0.54500002</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-14</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>0.482759</float>\n<float>0.5</float>\n<float>0.28200001</float>\n<float>0.60000002</float>\n<float>0.57599998</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-15</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>0.517241</float>\n<float>0.5</float>\n<float>0.19599999</float>\n<float>0.50599998</float>\n<float>0.62400001</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-16</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>0.55172402</float>\n<float>0.5</float>\n<float>0.149</float>\n<float>0.43099999</float>\n<float>0.67500001</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-17</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>0.58620697</float>\n<float>0.5</float>\n<float>0.122</float>\n<float>0.34900001</float>\n<float>0.72500002</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-18</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>0.62068999</float>\n<float>0.5</float>\n<float>0.145</float>\n<float>0.28600001</float>\n<float>0.773</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-19</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>0.65517199</float>\n<float>0.5</float>\n<float>0.204</float>\n<float>0.24699999</float>\n<float>0.80400002</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-2</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>0.068966001</float>\n<float>0.5</float>\n<float>0.949</float>\n<float>0.38800001</float>\n<float>0.15700001</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-20</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>0.68965501</float>\n<float>0.5</float>\n<float>0.28600001</float>\n<float>0.23100001</float>\n<float>0.82700002</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-21</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>0.72413802</float>\n<float>0.5</float>\n<float>0.384</float>\n<float>0.22400001</float>\n<float>0.81999999</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-22</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>0.75862098</float>\n<float>0.5</float>\n<float>0.49399999</float>\n<float>0.22</float>\n<float>0.77999997</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-23</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>0.79310298</float>\n<float>0.5</float>\n<float>0.62</float>\n<float>0.22</float>\n<float>0.73299998</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-24</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>0.827586</float>\n<float>0.5</float>\n<float>0.73299998</float>\n<float>0.23100001</float>\n<float>0.64300001</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-25</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>0.86206901</float>\n<float>0.5</float>\n<float>0.83099997</float>\n<float>0.255</float>\n<float>0.56099999</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-26</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>0.89655203</float>\n<float>0.5</float>\n<float>0.898</float>\n<float>0.30599999</float>\n<float>0.47499999</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-27</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>0.93103403</float>\n<float>0.5</float>\n<float>0.949</float>\n<float>0.40400001</float>\n<float>0.37599999</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-28</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>0.96551698</float>\n<float>0.5</float>\n<float>0.98000002</float>\n<float>0.54500002</float>\n<float>0.271</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-29</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>1</float>\n<float>0.5</float>\n<float>0.99199998</float>\n<float>0.745</float>\n<float>0.18000001</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-3</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>0.103448</float>\n<float>0.5</float>\n<float>0.972</float>\n<float>0.463</float>\n<float>0.125</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-4</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>0.137931</float>\n<float>0.5</float>\n<float>0.98799998</float>\n<float>0.55299997</float>\n<float>0.11</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-5</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>0.172414</float>\n<float>0.5</float>\n<float>0.99599999</float>\n<float>0.639</float>\n<float>0.125</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-6</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>0.20689701</float>\n<float>0.5</float>\n<float>0.99199998</float>\n<float>0.72500002</float>\n<float>0.17299999</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-7</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>0.24137899</float>\n<float>0.5</float>\n<float>0.96100003</float>\n<float>0.824</float>\n<float>0.243</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-8</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>0.27586201</float>\n<float>0.5</float>\n<float>0.91399997</float>\n<float>0.88599998</float>\n<float>0.32499999</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stop-9</key>\n<prop.list>\n<prop.pair>\n<key>Stops Color</key>\n<array>\n<array.type><float/></array.type>\n<float>0.31034499</float>\n<float>0.5</float>\n<float>0.84299999</float>\n<float>0.93300003</float>\n<float>0.40799999</float>\n<float>1</float>\n</array>\n</prop.pair>\n</prop.list>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Stops Size</key>\n<int type='unsigned' size='32'>30</int>\n</prop.pair>\n</prop.list>\n</prop.pair>\n</prop.list>\n</prop.pair>\n<prop.pair>\n<key>Gradient Colors</key>\n<string>1.0</string>\n</prop.pair>\n</prop.list>\n</prop.map>\n<?xpacket begin=\"\u00ef\u00bb\u00bf\" id=\"W5M0MpCehiHzreSzNTczkc9d\"?>\n<x:xmpmeta xmlns:x=\"adobe:ns:meta/\" x:xmptk=\"Adobe XMP Core 7.1-c000 79.b0f8be9, 2021/12/08-19:11:22        \">\n   <rdf:RDF xmlns:rdf=\"http://www.w3.org/1999/02/22-rdf-syntax-ns#\">\n      <rdf:Description rdf:about=\"\"\n            xmlns:dc=\"http://purl.org/dc/elements/1.1/\"\n            xmlns:xmp=\"http://ns.adobe.com/xap/1.0/\"\n            xmlns:xmpMM=\"http://ns.adobe.com/xap/1.0/mm/\"\n            xmlns:stEvt=\"http://ns.adobe.com/xap/1.0/sType/ResourceEvent#\">\n         <dc:format>application/vnd.adobe.aftereffects.preset-animation</dc:format>\n         <xmp:CreatorTool>Adobe Photoshop 23.2 (20220128.orig.527 28d5e1a)  (Macintosh)</xmp:CreatorTool>\n         <xmp:CreateDate>2026-04-18T06:49:17+03:00</xmp:CreateDate>\n         <xmp:MetadataDate>2026-04-18T06:49:17+03:00</xmp:MetadataDate>\n         <xmp:ModifyDate>2026-04-18T06:49:17+03:00</xmp:ModifyDate>\n         <xmpMM:InstanceID>xmp.iid:5d5c80d0-712a-40db-9dc8-09ebe1d77df5</xmpMM:InstanceID>\n         <xmpMM:DocumentID>xmp.did:5d5c80d0-712a-40db-9dc8-09ebe1d77df5</xmpMM:DocumentID>\n         <xmpMM:OriginalDocumentID>xmp.did:5d5c80d0-712a-40db-9dc8-09ebe1d77df5</xmpMM:OriginalDocumentID>\n         <xmpMM:History>\n            <rdf:Seq>\n               <rdf:li rdf:parseType=\"Resource\">\n                  <stEvt:action>created</stEvt:action>\n                  <stEvt:instanceID>xmp.iid:5d5c80d0-712a-40db-9dc8-09ebe1d77df5</stEvt:instanceID>\n                  <stEvt:when>2026-04-18T06:49:17+03:00</stEvt:when>\n                  <stEvt:softwareAgent>Adobe Photoshop 23.2 (20220128.orig.527 28d5e1a)  (Macintosh)</stEvt:softwareAgent>\n               </rdf:li>\n            </rdf:Seq>\n         </xmpMM:History>\n      </rdf:Description>\n   </rdf:RDF>\n</x:xmpmeta>\n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                           \n<?xpacket end=\"w\"?>";

	var gradientPresetSizes = [2, 4, 8, 20, 30];

	function selectGradientPresetSize(stopCount) {
		for (var i = 0; i < gradientPresetSizes.length; i += 1) {
			if (stopCount <= gradientPresetSizes[i]) {
				return gradientPresetSizes[i];
			}
		}
		return gradientPresetSizes[gradientPresetSizes.length - 1];
	}

	function getGradientFloatString(value) {
		var stringValue = Number(value).toFixed(9).replace(/0+$/g, '').replace(/\.$/g, '');
		if (stringValue === '-0') stringValue = '0';
		return stringValue;
	}

	function getGradientFloatLineCapacity(originalLine) {
		var match = originalLine.match(/^(\s*<float>)([^<]*)(<\/float>\s*)$/);
		return match ? match[2].length : 0;
	}
	var strokeDashesPresetBinary = "RIFX\x00\x00\x0b2FaFXhead\x00\x00\x00\x10\x00\x00\x00\x03\x00\x00\x00]\x00\x00\x00+\x00\x00\x00\x00LIST\x00\x00\x0b\x0ebescbeso\x00\x00\x008\x00\x00\x00\x01\x00\x00\x00\x01\x00\x00\x00\x00\x00\x00x\x00\x00<\x00\x00\x00\x00\x00\x04\x00\x01\x00\x01\x02\x00\x02\x00?\xf0\x00\x00\x00\x00\x00\x00?\xf0\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\xff\xff\xff\xffLIST\x00\x00\x01\x84tdsptdot\x00\x00\x00\x04\xff\xff\xff\xfftdpl\x00\x00\x00\x04\x00\x00\x00\x05LIST\x00\x00\x00@tdsitdix\x00\x00\x00\x04\xff\xff\xff\xfftdmn\x00\x00\x00(ADBE Root Vectors Group\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00LIST\x00\x00\x00@tdsitdix\x00\x00\x00\x04\x00\x00\x00\x00tdmn\x00\x00\x00(ADBE Vector Group\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00LIST\x00\x00\x00@tdsitdix\x00\x00\x00\x04\xff\xff\xff\xfftdmn\x00\x00\x00(ADBE Vectors Group\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00LIST\x00\x00\x00@tdsitdix\x00\x00\x00\x04\x00\x00\x00\x01tdmn\x00\x00\x00(ADBE Vector Graphic - Stroke\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00LIST\x00\x00\x00@tdsitdix\x00\x00\x00\x04\xff\xff\xff\xfftdmn\x00\x00\x00(ADBE Vector Stroke Dashes\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00tdsn\x00\x00\x00\x0eUtf8\x00\x00\x00\x06DashesLIST\x00\x00\x00dtdsptdot\x00\x00\x00\x04\xff\xff\xff\xfftdpl\x00\x00\x00\x04\x00\x00\x00\x01LIST\x00\x00\x00@tdsitdix\x00\x00\x00\x04\xff\xff\xff\xfftdmn\x00\x00\x00(ADBE End of path sentinel\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00LIST\x00\x00\x08\xb4tdgptdsb\x00\x00\x00\x04\x00\x00\x00\x01tdsn\x00\x00\x00\x0eUtf8\x00\x00\x00\x06Dashestdmn\x00\x00\x00(ADBE Vector Stroke Dash 1\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00LIST\x00\x00\x00\xfatdbstdsb\x00\x00\x00\x04\x00\x00\x00\x01tdsn\x00\x00\x00\x0eUtf8\x00\x00\x00\x06-_0_/-tdb4\x00\x00\x00|\xdb\x99\x00\x01\x00\x01\x00\x00\xff\xff\xff\xff\x00\x00x\x00?\x1a6\xe2\xeb\x1cC-?\xf0\x00\x00\x00\x00\x00\x00?\xf0\x00\x00\x00\x00\x00\x00?\xf0\x00\x00\x00\x00\x00\x00?\xf0\x00\x00\x00\x00\x00\x00\x00\x00\x00\x04\x08\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00cdat\x00\x00\x00(@H\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00tdum\x00\x00\x00\x08\x00\x00\x00\x00\x00\x00\x00\x00tduM\x00\x00\x00\x08@Y\x00\x00\x00\x00\x00\x00tdmn\x00\x00\x00(ADBE Vector Stroke Gap 1\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00LIST\x00\x00\x00\xfatdbstdsb\x00\x00\x00\x04\x00\x00\x00\x01tdsn\x00\x00\x00\x0eUtf8\x00\x00\x00\x06-_0_/-tdb4\x00\x00\x00|\xdb\x99\x00\x01\x00\x01\x00\x00\xff\xff\xff\xff\x00\x00x\x00?\x1a6\xe2\xeb\x1cC-?\xf0\x00\x00\x00\x00\x00\x00?\xf0\x00\x00\x00\x00\x00\x00?\xf0\x00\x00\x00\x00\x00\x00?\xf0\x00\x00\x00\x00\x00\x00\x00\x00\x00\x04\x08\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00cdat\x00\x00\x00(@2\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00tdum\x00\x00\x00\x08\x00\x00\x00\x00\x00\x00\x00\x00tduM\x00\x00\x00\x08@Y\x00\x00\x00\x00\x00\x00tdmn\x00\x00\x00(ADBE Vector Stroke Dash 2\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00LIST\x00\x00\x00\xfatdbstdsb\x00\x00\x00\x04\x00\x00\x00\x01tdsn\x00\x00\x00\x0eUtf8\x00\x00\x00\x06-_0_/-tdb4\x00\x00\x00|\xdb\x99\x00\x01\x00\x01\x00\x00\xff\xff\xff\xff\x00\x00x\x00?\x1a6\xe2\xeb\x1cC-?\xf0\x00\x00\x00\x00\x00\x00?\xf0\x00\x00\x00\x00\x00\x00?\xf0\x00\x00\x00\x00\x00\x00?\xf0\x00\x00\x00\x00\x00\x00\x00\x00\x00\x04\x08\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00cdat\x00\x00\x00(@@\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00tdum\x00\x00\x00\x08\x00\x00\x00\x00\x00\x00\x00\x00tduM\x00\x00\x00\x08@Y\x00\x00\x00\x00\x00\x00tdmn\x00\x00\x00(ADBE Vector Stroke Gap 2\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00LIST\x00\x00\x00\xfatdbstdsb\x00\x00\x00\x04\x00\x00\x00\x01tdsn\x00\x00\x00\x0eUtf8\x00\x00\x00\x06-_0_/-tdb4\x00\x00\x00|\xdb\x99\x00\x01\x00\x01\x00\x00\xff\xff\xff\xff\x00\x00x\x00?\x1a6\xe2\xeb\x1cC-?\xf0\x00\x00\x00\x00\x00\x00?\xf0\x00\x00\x00\x00\x00\x00?\xf0\x00\x00\x00\x00\x00\x00?\xf0\x00\x00\x00\x00\x00\x00\x00\x00\x00\x04\x08\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00cdat\x00\x00\x00(@,\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00tdum\x00\x00\x00\x08\x00\x00\x00\x00\x00\x00\x00\x00tduM\x00\x00\x00\x08@Y\x00\x00\x00\x00\x00\x00tdmn\x00\x00\x00(ADBE Vector Stroke Dash 3\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00LIST\x00\x00\x00\xfatdbstdsb\x00\x00\x00\x04\x00\x00\x00\x01tdsn\x00\x00\x00\x0eUtf8\x00\x00\x00\x06-_0_/-tdb4\x00\x00\x00|\xdb\x99\x00\x01\x00\x01\x00\x00\xff\xff\xff\xff\x00\x00x\x00?\x1a6\xe2\xeb\x1cC-?\xf0\x00\x00\x00\x00\x00\x00?\xf0\x00\x00\x00\x00\x00\x00?\xf0\x00\x00\x00\x00\x00\x00?\xf0\x00\x00\x00\x00\x00\x00\x00\x00\x00\x04\x08\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00cdat\x00\x00\x00(@4\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00tdum\x00\x00\x00\x08\x00\x00\x00\x00\x00\x00\x00\x00tduM\x00\x00\x00\x08@Y\x00\x00\x00\x00\x00\x00tdmn\x00\x00\x00(ADBE Vector Stroke Gap 3\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00LIST\x00\x00\x00\xfatdbstdsb\x00\x00\x00\x04\x00\x00\x00\x01tdsn\x00\x00\x00\x0eUtf8\x00\x00\x00\x06-_0_/-tdb4\x00\x00\x00|\xdb\x99\x00\x01\x00\x01\x00\x00\xff\xff\xff\xff\x00\x00x\x00?\x1a6\xe2\xeb\x1cC-?\xf0\x00\x00\x00\x00\x00\x00?\xf0\x00\x00\x00\x00\x00\x00?\xf0\x00\x00\x00\x00\x00\x00?\xf0\x00\x00\x00\x00\x00\x00\x00\x00\x00\x04\x08\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00cdat\x00\x00\x00(@$\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00tdum\x00\x00\x00\x08\x00\x00\x00\x00\x00\x00\x00\x00tduM\x00\x00\x00\x08@Y\x00\x00\x00\x00\x00\x00tdmn\x00\x00\x00(ADBE Vector Stroke Offset\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00LIST\x00\x00\x00\xfatdbstdsb\x00\x00\x00\x04\x00\x00\x00\x01tdsn\x00\x00\x00\x0eUtf8\x00\x00\x00\x06-_0_/-tdb4\x00\x00\x00|\xdb\x99\x00\x01\x00\x01\x00\x00\xff\xff\xff\xff\x00\x00x\x00?\x1a6\xe2\xeb\x1cC-?\xf0\x00\x00\x00\x00\x00\x00?\xf0\x00\x00\x00\x00\x00\x00?\xf0\x00\x00\x00\x00\x00\x00?\xf0\x00\x00\x00\x00\x00\x00\x00\x00\x00\x04\x08\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00cdat\x00\x00\x00(@\x18\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00tdum\x00\x00\x00\x08\x00\x00\x00\x00\x00\x00\x00\x00tduM\x00\x00\x00\x08@Y\x00\x00\x00\x00\x00\x00tdmn\x00\x00\x00(ADBE Group End\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00<?xpacket begin=\"\xef\xbb\xbf\" id=\"W5M0MpCehiHzreSzNTczkc9d\"?>\n<x:xmpmeta xmlns:x=\"adobe:ns:meta/\" x:xmptk=\"Adobe XMP Core 7.1-c000 79.b0f8be9, 2021/12/08-19:11:22        \">\n   <rdf:RDF xmlns:rdf=\"http://www.w3.org/1999/02/22-rdf-syntax-ns#\">\n      <rdf:Description rdf:about=\"\"\n            xmlns:dc=\"http://purl.org/dc/elements/1.1/\"\n            xmlns:xmp=\"http://ns.adobe.com/xap/1.0/\"\n            xmlns:xmpMM=\"http://ns.adobe.com/xap/1.0/mm/\"\n            xmlns:stEvt=\"http://ns.adobe.com/xap/1.0/sType/ResourceEvent#\">\n         <dc:format>application/vnd.adobe.aftereffects.preset-animation</dc:format>\n         <xmp:CreatorTool>Adobe Photoshop 23.2 (20220128.orig.527 28d5e1a)  (Macintosh)</xmp:CreatorTool>\n         <xmp:CreateDate>2026-04-18T23:39:24+03:00</xmp:CreateDate>\n         <xmp:MetadataDate>2026-04-18T23:39:24+03:00</xmp:MetadataDate>\n         <xmp:ModifyDate>2026-04-18T23:39:24+03:00</xmp:ModifyDate>\n         <xmpMM:InstanceID>xmp.iid:4ebf9572-eb3c-42f6-903f-522d0b173225</xmpMM:InstanceID>\n         <xmpMM:DocumentID>xmp.did:4ebf9572-eb3c-42f6-903f-522d0b173225</xmpMM:DocumentID>\n         <xmpMM:OriginalDocumentID>xmp.did:4ebf9572-eb3c-42f6-903f-522d0b173225</xmpMM:OriginalDocumentID>\n         <xmpMM:History>\n            <rdf:Seq>\n               <rdf:li rdf:parseType=\"Resource\">\n                  <stEvt:action>created</stEvt:action>\n                  <stEvt:instanceID>xmp.iid:4ebf9572-eb3c-42f6-903f-522d0b173225</stEvt:instanceID>\n                  <stEvt:when>2026-04-18T23:39:24+03:00</stEvt:when>\n                  <stEvt:softwareAgent>Adobe Photoshop 23.2 (20220128.orig.527 28d5e1a)  (Macintosh)</stEvt:softwareAgent>\n               </rdf:li>\n            </rdf:Seq>\n         </xmpMM:History>\n      </rdf:Description>\n   </rdf:RDF>\n</x:xmpmeta>\n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                                                                                                    \n                           \n<?xpacket end=\"w\"?>";

	function clampGradientValue(value, min, max) {
		value = Number(value);
		if (!isFinite(value)) value = min;
		if (value < min) return min;
		if (value > max) return max;
		return value;
	}

	function getOwningLayer(element) {
		var current = element;
		while (current && current.parentProperty) {
			current = current.parentProperty;
		}
		return current;
	}

	function checkFolder(folder) {
		if (!Folder(folder).exists) Folder(folder).create();
		return Folder(folder);
	}

	function createFileFromBinary(targetFolder, filename, binaryString) {
		var myFile = new File(targetFolder + '/' + filename);
		myFile.encoding = 'BINARY';
		if (!myFile.open('w')) {
			throw new Error('Cannot create preset file: ' + myFile.error);
		}
		myFile.write(binaryString);
		if (!myFile.close()) {
			throw new Error('Cannot close preset file: ' + myFile.error);
		}
		return myFile;
	}

	function logPresetDebug(label, pairs) {
		if (!bm_eventDispatcher || !bm_eventDispatcher.log) {
			return;
		}
		var parts = [label];
		var key;
		for (key in pairs) {
			if (pairs.hasOwnProperty(key)) {
				parts.push(key + '=' + pairs[key]);
			}
		}
		bm_eventDispatcher.log(parts.join(' | '));
	}

	function describePresetFile(file) {
		if (!file) {
			return {
				fsName: 'null',
				exists: false,
				length: 0
			};
		}
		var length = 0;
		try { length = file.length || 0; } catch (err) {}
		return {
			fsName: file.fsName || file.fullName || file.absoluteURI || 'unknown',
			exists: !!file.exists,
			length: length
		};
	}

	function getAeDebugInfo() {
		var os = 'unknown';
		var version = 'unknown';
		try { os = $.os; } catch (osError) {}
		try { version = app.version; } catch (versionError) {}
		return 'AE=' + version + ', OS=' + os;
	}

	function alertPresetDebug(kind, stage, message, pairs) {
		if (!bm_eventDispatcher || !bm_eventDispatcher.alert) {
			return;
		}
		var parts = ['BM import ' + kind + ' preset ' + stage + ': ' + message, getAeDebugInfo()];
		var key;
		for (key in pairs) {
			if (pairs.hasOwnProperty(key)) {
				parts.push(key + '=' + pairs[key]);
			}
		}
		bm_eventDispatcher.alert(parts.join('\n'));
	}

	function arrayContainsReference(items, target) {
		var i;
		for (i = 0; i < items.length; i += 1) {
			if (items[i] === target) {
				return true;
			}
		}
		return false;
	}

	function safeGetProperty(element, propertyName) {
		if (!element || !element.property) {
			return null;
		}
		try {
			return element.property(propertyName);
		} catch (error) {
			return null;
		}
	}

	function normalizeComparableValue(value) {
		var index;
		var result;
		if (value === undefined || value === null) {
			return null;
		}
		if (typeof value === 'number') {
			return Math.round(value * 1000) / 1000;
		}
		if (value instanceof Array) {
			result = [];
			for (index = 0; index < value.length; index += 1) {
				result.push(normalizeComparableValue(value[index]));
			}
			if (result.length === 1 && typeof result[0] === 'number') {
				return result[0];
			}
			return result;
		}
		return value;
	}

	function getPropertyCurrentValue(property) {
		if (!property) {
			return null;
		}
		try {
			return normalizeComparableValue(property.valueAtTime(0, true));
		} catch (error) {
			try {
				return normalizeComparableValue(property.value);
			} catch (error2) {
				return null;
			}
		}
	}

	function buildGradientPropertySnapshot(property) {
		var colorsProperty = safeGetProperty(property, 'Colors');
		return {
			property: property,
			propertyIndex: property ? property.propertyIndex : null,
			matchName: property ? property.matchName : null,
			type: getPropertyCurrentValue(safeGetProperty(property, 'Type')),
			startPoint: getPropertyCurrentValue(safeGetProperty(property, 'Start Point')),
			endPoint: getPropertyCurrentValue(safeGetProperty(property, 'End Point')),
			opacity: getPropertyCurrentValue(safeGetProperty(property, 'Opacity')),
			highlightLength: getPropertyCurrentValue(safeGetProperty(property, 'Highlight Length')),
			highlightAngle: getPropertyCurrentValue(safeGetProperty(property, 'Highlight Angle')),
			strokeWidth: getPropertyCurrentValue(safeGetProperty(property, 'Stroke Width')),
			miterLimit: getPropertyCurrentValue(safeGetProperty(property, 'Miter Limit')),
			colorsNumKeys: colorsProperty ? colorsProperty.numKeys : 0,
			colorsValue: getPropertyCurrentValue(colorsProperty)
		};
	}

	function collectGradientSnapshots(properties) {
		var results = [];
		var index;
		for (index = 0; index < properties.length; index += 1) {
			results.push(buildGradientPropertySnapshot(properties[index]));
		}
		return results;
	}

	function buildGradientTargetSnapshot(gradientMatchName, placeholderProperty, targetColorsValue, targetColorsNumKeys) {
		return {
			matchName: gradientMatchName,
			propertyIndex: placeholderProperty ? placeholderProperty.propertyIndex : null,
			colorsNumKeys: targetColorsNumKeys || 0,
			colorsValue: normalizeComparableValue(targetColorsValue)
		};
	}

	function buildExpectedColorsValueFromStops(stops) {
		var values = [];
		var index;
		for (index = 0; index < stops.length; index += 1) {
			values.push(stops[index].position);
			values.push(stops[index].color.r);
			values.push(stops[index].color.g);
			values.push(stops[index].color.b);
		}
		for (index = 0; index < stops.length; index += 1) {
			values.push(stops[index].position);
			values.push(stops[index].opacity);
		}
		return values;
	}

	function hasMeaningfulGradientSnapshotMismatch(snapshot, targetSnapshot) {
		var score;
		if (!snapshot) {
			return true;
		}
		score = scoreGradientSnapshotAgainstTarget(snapshot, targetSnapshot);
		return score[0] > 0 || score[1] > 0.01;
	}

	function compareComparableValues(actualValue, expectedValue) {
		var score = 0;
		var index;
		if (expectedValue === undefined || expectedValue === null) {
			return 0;
		}
		if (actualValue === undefined || actualValue === null) {
			return 100000;
		}
		if (typeof actualValue === 'number' && typeof expectedValue === 'number') {
			return Math.abs(actualValue - expectedValue);
		}
		if (actualValue instanceof Array && expectedValue instanceof Array) {
			score += Math.abs(actualValue.length - expectedValue.length) * 1000;
			for (index = 0; index < actualValue.length && index < expectedValue.length; index += 1) {
				score += compareComparableValues(actualValue[index], expectedValue[index]);
			}
			return score;
		}
		return 100000;
	}

	function comparePriorityVectors(left, right) {
		var index;
		var leftValue;
		var rightValue;
		if (!left && !right) {
			return 0;
		}
		if (!left) {
			return 1;
		}
		if (!right) {
			return -1;
		}
		for (index = 0; index < left.length || index < right.length; index += 1) {
			leftValue = index < left.length ? left[index] : 0;
			rightValue = index < right.length ? right[index] : 0;
			if (leftValue < rightValue) {
				return -1;
			}
			if (leftValue > rightValue) {
				return 1;
			}
		}
		return 0;
	}

	function scoreGradientSnapshotAgainstTarget(snapshot, targetSnapshot) {
		if (!snapshot || !targetSnapshot || snapshot.matchName !== targetSnapshot.matchName) {
			return [100000000];
		}
		return [
			compareComparableValues(snapshot.colorsNumKeys, targetSnapshot.colorsNumKeys),
			compareComparableValues(snapshot.colorsValue, targetSnapshot.colorsValue),
			compareComparableValues(snapshot.propertyIndex, targetSnapshot.propertyIndex)
		];
	}

	function scoreGradientSnapshots(snapshot, referenceSnapshot) {
		if (!snapshot || !referenceSnapshot || snapshot.matchName !== referenceSnapshot.matchName) {
			return [100000000];
		}
		return scoreGradientSnapshotAgainstTarget(snapshot, referenceSnapshot);
	}

	function selectReservedSiblingSnapshotIndices(beforeSnapshots, afterSnapshots) {
		var reserved = [];
		var usedAfter = {};
		var beforeIndex;
		var afterIndex;
		var searchStartIndex = 0;
		var bestAfterIndex;
		var bestScore;
		var currentScore;
		for (beforeIndex = 0; beforeIndex < beforeSnapshots.length; beforeIndex += 1) {
			bestAfterIndex = -1;
			bestScore = null;
			for (afterIndex = searchStartIndex; afterIndex < afterSnapshots.length; afterIndex += 1) {
				if (usedAfter[afterIndex]) {
					continue;
				}
				currentScore = scoreGradientSnapshots(afterSnapshots[afterIndex], beforeSnapshots[beforeIndex]);
				if (bestScore === null || comparePriorityVectors(currentScore, bestScore) < 0) {
					bestScore = currentScore;
					bestAfterIndex = afterIndex;
				}
			}
			if (bestAfterIndex !== -1) {
				usedAfter[bestAfterIndex] = true;
				reserved.push(bestAfterIndex);
				searchStartIndex = bestAfterIndex + 1;
			}
		}
		return reserved;
	}

	function isReservedSnapshotIndex(index, reservedIndices) {
		var reservedIndex;
		for (reservedIndex = 0; reservedIndex < reservedIndices.length; reservedIndex += 1) {
			if (reservedIndices[reservedIndex] === index) {
				return true;
			}
		}
		return false;
	}

	function pickSemanticallyMatchedGradientProperty(afterSnapshots, reservedIndices, targetSnapshot, candidateProperties) {
		var bestSnapshot = null;
		var bestScore = null;
		var fallbackSnapshot = null;
		var fallbackScore = null;
		var index;
		var currentScore;
		for (index = 0; index < afterSnapshots.length; index += 1) {
			if (candidateProperties && !arrayContainsReference(candidateProperties, afterSnapshots[index].property)) {
				continue;
			}
			currentScore = scoreGradientSnapshotAgainstTarget(afterSnapshots[index], targetSnapshot);
			if (fallbackScore === null || comparePriorityVectors(currentScore, fallbackScore) < 0) {
				fallbackScore = currentScore;
				fallbackSnapshot = afterSnapshots[index];
			}
			if (!isReservedSnapshotIndex(index, reservedIndices) && (bestScore === null || comparePriorityVectors(currentScore, bestScore) < 0)) {
				bestScore = currentScore;
				bestSnapshot = afterSnapshots[index];
			}
		}
		return bestSnapshot ? bestSnapshot.property : (fallbackSnapshot ? fallbackSnapshot.property : null);
	}

	function clampCompTime(comp, value) {
		var minTime = 0;
		var maxTime = 10800;
		var duration;
		if (!comp) {
			return value;
		}
		try { minTime = comp.displayStartTime || 0; } catch (startError) {}
		try {
			duration = comp.duration;
			if (duration !== undefined && duration !== null) {
				maxTime = minTime + duration;
			}
		} catch (durationError) {}
		value = Number(value);
		if (!isFinite(value)) {
			value = minTime;
		}
		if (value < minTime) {
			return minTime;
		}
		if (value > maxTime) {
			return maxTime;
		}
		return value;
	}

	function setCompTimeSafe(comp, value) {
		if (!comp) {
			return null;
		}
		var safeTime = clampCompTime(comp, value);
		comp.time = safeTime;
		return safeTime;
	}

	function deselectCompProperties(comp) {
		if (!comp || !comp.selectedProperties) return;
		var selected = comp.selectedProperties;
		while (selected.length) {
			try { selected[0].selected = false; } catch (err) { break; }
		}
	}

	function deselectCompLayers(comp) {
		if (!comp || !comp.layers) return;
		for (var i = 1; i <= comp.layers.length; i += 1) {
			try { comp.layers[i].selected = false; } catch (err) {}
		}
	}

	function deselectAllInViewer(comp) {
		if (!comp || !comp.openInViewer) {
			return;
		}
		comp.openInViewer();
		app.executeCommand(2004);
	}

	function getGradientColorPointCount(values) {
		var total = values && values.length ? values.length : 0;
		var pointCount;
		for (pointCount = Math.min(50, Math.floor(total / 4)); pointCount >= 2; pointCount -= 1) {
			var remainder = total - (pointCount * 4);
			if (remainder === 0 || (remainder >= 2 && remainder % 2 === 0)) {
				return pointCount;
			}
		}
		return 0;
	}

	function getMaxGradientComponentDelta(left, right, keys) {
		var maxDelta = 0;
		var index;
		var delta;
		for (index = 0; index < keys.length; index += 1) {
			delta = Math.abs(Number(left[keys[index]]) - Number(right[keys[index]]));
			if (delta > maxDelta) {
				maxDelta = delta;
			}
		}
		return maxDelta;
	}

	function getSyntheticMidpointSeriesInfo(stops) {
		var maxPositionError = 0;
		var index;
		var left;
		var mid;
		var right;
		var positionError;
		var collapsed = [];
		if (stops.length < 3 || stops.length % 2 === 0) {
			return { apply: false, reason: 'unsupported_layout' };
		}
		for (index = 1; index < stops.length - 1; index += 2) {
			left = stops[index - 1];
			mid = stops[index];
			right = stops[index + 1];
			if (!(left.position < mid.position && mid.position < right.position)) {
				return { apply: false, reason: 'non_monotonic_midpoint' };
			}
			positionError = Math.abs(mid.position - ((left.position + right.position) * 0.5));
			if (positionError > maxPositionError) {
				maxPositionError = positionError;
			}
			if (positionError > 0.02) {
				return { apply: false, reason: 'midpoint_position_deviation' };
			}
		}
		for (index = 0; index < stops.length; index += 2) {
			collapsed.push(stops[index]);
		}
		return { apply: true, reason: 'synthetic_midpoint_positions', collapsed: collapsed };
	}

	function collapseSyntheticGradientMidpoints(colorStops, alphaStops) {
		var colorInfo = getSyntheticMidpointSeriesInfo(colorStops);
		var alphaInfo = alphaStops.length ? getSyntheticMidpointSeriesInfo(alphaStops) : null;
		if (!colorInfo.apply) {
			return [colorStops, alphaStops];
		}
		return [colorInfo.collapsed, alphaInfo && alphaInfo.apply ? alphaInfo.collapsed : alphaStops];
	}

	function buildGradientStops(values, explicitPointCount) {
		if (!values || !values.length) {
			return null;
		}
		var pointCount = explicitPointCount && explicitPointCount >= 2 ? Math.floor(explicitPointCount) : getGradientColorPointCount(values);
		if (pointCount < 2 || values.length < pointCount * 4) {
			return null;
		}
		var opacityOffset = pointCount * 4;
		var colorStops = [];
		var opacityStops = [];
		var collapsedStops;
		var i;
		for (i = 0; i < pointCount; i += 1) {
			var colorBaseIndex = i * 4;
			colorStops.push({
				position: clampGradientValue(values[colorBaseIndex], 0, 1),
				r: clampGradientValue(values[colorBaseIndex + 1], 0, 1),
				g: clampGradientValue(values[colorBaseIndex + 2], 0, 1),
				b: clampGradientValue(values[colorBaseIndex + 3], 0, 1)
			});
		}
		for (i = opacityOffset; i + 1 < values.length; i += 2) {
			opacityStops.push({
				position: clampGradientValue(values[i], 0, 1),
				alpha: clampGradientValue(values[i + 1], 0, 1)
			});
		}
		if (explicitPointCount && explicitPointCount > 3 && explicitPointCount % 2 === 1) {
			collapsedStops = [[], []];
			for (i = 0; i < colorStops.length; i += 2) {
				collapsedStops[0].push(colorStops[i]);
			}
			for (i = 0; i < opacityStops.length; i += 2) {
				collapsedStops[1].push(opacityStops[i]);
			}
		} else {
			collapsedStops = collapseSyntheticGradientMidpoints(colorStops, opacityStops);
		}
		colorStops = collapsedStops[0];
		opacityStops = collapsedStops[1];
		function resolveOpacity(position, index) {
			var nearestIndex = -1;
			var nearestDistance = 999999;
			var fallbackIndex;
			if (!opacityStops.length) {
				return 1;
			}
			for (fallbackIndex = 0; fallbackIndex < opacityStops.length; fallbackIndex += 1) {
				var distance = Math.abs(opacityStops[fallbackIndex].position - position);
				if (distance < nearestDistance) {
					nearestDistance = distance;
					nearestIndex = fallbackIndex;
				}
			}
			return nearestIndex >= 0 ? opacityStops[nearestIndex].alpha : 1;
		}
		var stops = [];
		for (i = 0; i < colorStops.length; i += 1) {
			var colorStop = colorStops[i];
			var position = colorStop.position;
			var opacity = resolveOpacity(position, i);
			stops.push({
				position: position,
				midPoint: 0.5,
				opacity: opacity,
				color: {
					r: colorStop.r,
					g: colorStop.g,
					b: colorStop.b
				}
			});
		}
		return stops;
	}

	function expandGradientStopsToPresetSize(stops, presetSize) {
		var effectiveStops = stops.slice(0, presetSize);
		var lastStop = effectiveStops.length ? effectiveStops[effectiveStops.length - 1] : null;
		while (lastStop && effectiveStops.length < presetSize) {
			effectiveStops.push(lastStop);
		}
		return effectiveStops;
	}

	function materializeGradientTemplatePlaceholders(templateString, effectiveStops, lineBreak) {
		var templateLines = templateString.split(lineBreak);
		var lines = [];
		var lineIndex;
		for (lineIndex = 0; lineIndex < templateLines.length; lineIndex += 1) {
			var line = templateLines[lineIndex];
			if (line.indexOf('STOP_') !== 0) {
				lines.push(line);
				continue;
			}
			var split = line.split('_');
			var stopIndex = parseInt(split[1], 10);
			var type = split[2];
			var stop = effectiveStops[stopIndex];
			if (!stop) {
				continue;
			}
			if (type === 'POSITION') {
				lines.push('<float>' + getGradientFloatString(stop.position) + '</float>');
				lines.push('<float>' + getGradientFloatString(stop.midPoint) + '</float>');
				lines.push('<float>' + getGradientFloatString(stop.opacity) + '</float>');
			} else if (type === 'COLOR') {
				lines.push('<float>' + getGradientFloatString(stop.position) + '</float>');
				lines.push('<float>' + getGradientFloatString(stop.midPoint) + '</float>');
				lines.push('<float>' + getGradientFloatString(stop.color.r) + '</float>');
				lines.push('<float>' + getGradientFloatString(stop.color.g) + '</float>');
				lines.push('<float>' + getGradientFloatString(stop.color.b) + '</float>');
				if (lineIndex + 1 >= templateLines.length || templateLines[lineIndex + 1].indexOf('<float>1</float>') !== 0) {
					lines.push('<float>1</float>');
				}
			} else {
				lines.push(line);
			}
		}
		return lines.join(lineBreak);
	}

	function writeRifxUint32(binaryString, offset, value) {
		value = Math.max(0, Math.floor(Number(value) || 0));
		return binaryString.substring(0, offset)
			+ String.fromCharCode(Math.floor(value / 16777216) % 256)
			+ String.fromCharCode(Math.floor(value / 65536) % 256)
			+ String.fromCharCode(Math.floor(value / 256) % 256)
			+ String.fromCharCode(value % 256)
			+ binaryString.substring(offset + 4);
	}

	function readRifxUint32(binaryString, offset) {
		return binaryString.charCodeAt(offset) * 16777216
			+ binaryString.charCodeAt(offset + 1) * 65536
			+ binaryString.charCodeAt(offset + 2) * 256
			+ binaryString.charCodeAt(offset + 3);
	}

	function findLastIndexOfString(binaryString, needle, beforeIndex) {
		var maxIndex = beforeIndex === undefined || beforeIndex === null ? binaryString.length - needle.length : beforeIndex;
		var i;
		for (i = maxIndex; i >= 0; i -= 1) {
			if (binaryString.substr(i, needle.length) === needle) {
				return i;
			}
		}
		return -1;
	}

	function fixGradientPresetChunkSizes(binaryString) {
		var xmlStart = binaryString.indexOf("<?xml version='1.0'?>");
		var xmpStart = binaryString.indexOf('<?xpacket begin=', xmlStart);
		var gckyIndex;
		var listBeforeGcky;
		if (xmlStart < 0 || xmpStart < 0) {
			return binaryString;
		}
		gckyIndex = findLastIndexOfString(binaryString, 'GCkyUtf8', xmlStart);
		listBeforeGcky = findLastIndexOfString(binaryString, 'LIST', gckyIndex);
		if (gckyIndex < 0 || listBeforeGcky < 0) {
			return binaryString;
		}
		binaryString = writeRifxUint32(binaryString, gckyIndex + 8, xmpStart - xmlStart);
		binaryString = writeRifxUint32(binaryString, listBeforeGcky + 4, xmpStart - listBeforeGcky - 8);
		binaryString = writeRifxUint32(binaryString, 4, binaryString.length - 8);
		return binaryString;
	}

	function formatGradientFloat(value, originalLine) {
		var stringValue = getGradientFloatString(value);
		var match = originalLine.match(/^(\s*<float>)([^<]*)(<\/float>\s*)$/);
		if (!match) {
			return '<float>' + stringValue + '</float>';
		}
		return match[1] + stringValue + match[3];
	}

	function formatGradientFloatInPlace(value, originalLine) {
		var match = originalLine.match(/^(\s*<float>)([^<]*)(<\/float>\s*)$/);
		var stringValue = getGradientFloatString(value);
		var capacity;
		var precision;
		if (!match) {
			return '<float>' + stringValue + '</float>';
		}
		capacity = match[2].length;
		if (stringValue.length > capacity) {
			for (precision = 8; precision >= 0; precision -= 1) {
				stringValue = Number(value).toFixed(precision).replace(/0+$/g, '').replace(/\.$/g, '');
				if (stringValue === '-0') stringValue = '0';
				if (stringValue.length <= capacity) break;
			}
		}
		if (stringValue.length < capacity) {
			stringValue += new Array(capacity - stringValue.length + 1).join(' ');
		}
		if (stringValue.length > capacity) {
			stringValue = stringValue.substring(0, capacity);
		}
		return match[1] + stringValue + match[3];
	}

	function formatGradientInt(value, originalLine, maxValue) {
		var maximum = Math.max(2, Math.round(Number(maxValue) || 0));
		var stringValue = String(Math.max(2, Math.min(maximum, Math.round(Number(value) || 0))));
		var match = originalLine.match(/^(\s*<int[^>]*>)([^<]*)(<\/int>\s*)$/);
		if (!match) {
			return "<int type='unsigned' size='32'>" + stringValue + '</int>';
		}
		return match[1] + stringValue + match[3];
	}


	function applyGradientPresetToColors(colorsProp, value, time, elementId) {
		var stops = buildGradientStops(value, gradientPointCounts[elementId]);
		if (!stops || stops.length < 2) {
			return false;
		}
		var presetSize = selectGradientPresetSize(stops.length);
		var outputString;
		var materializedLines;
		var lineBreak;
		var currentStopIndex = -1;
		var currentMode = null;
		var floatBuffer = [];
		var effectiveStops;
		var presetFits = false;
		var presetIndex;
		var lineIndex;
		var preservePresetLength = false;
		for (presetIndex = 0; presetIndex < gradientPresetSizes.length; presetIndex += 1) {
			if (gradientPresetSizes[presetIndex] < presetSize || (stops.length <= 4 && gradientPresetSizes[presetIndex] > 4)) {
				continue;
			}
			presetSize = gradientPresetSizes[presetIndex];
			outputString = gradientPresetBinaries[presetSize] || gradientPresetBinaries[30];
			materializedLines = outputString.split(/\r\n|\n|\r/);
			lineBreak = outputString.indexOf('\r\n') !== -1 ? '\r\n' : '\n';
			effectiveStops = expandGradientStopsToPresetSize(stops, presetSize);
			preservePresetLength = outputString.indexOf('STOP_') === -1;
			presetFits = true;
			break;
		}
		if (!presetFits) {
			presetSize = stops.length <= 4 ? 4 : 30;
			outputString = gradientPresetBinaries[presetSize];
			materializedLines = outputString.split(/\r\n|\n|\r/);
			lineBreak = outputString.indexOf('\r\n') !== -1 ? '\r\n' : '\n';
			effectiveStops = expandGradientStopsToPresetSize(stops, presetSize);
			preservePresetLength = outputString.indexOf('STOP_') === -1;
		}
		if (outputString.indexOf('STOP_') !== -1) {
			outputString = materializeGradientTemplatePlaceholders(outputString, effectiveStops, lineBreak);
			outputString = fixGradientPresetChunkSizes(outputString);
			materializedLines = outputString.split(/\r\n|\n|\r/);
		}
		function flushMaterializedFloatBuffer() {
			if (!floatBuffer.length || currentStopIndex < 0 || currentStopIndex >= effectiveStops.length) {
				floatBuffer = [];
				return;
			}
			var stop = effectiveStops[currentStopIndex];
			var values = null;
			if (currentMode === 'alpha' && floatBuffer.length === 3) {
				values = [stop.position, stop.midPoint, stop.opacity];
			} else if (currentMode === 'color' && floatBuffer.length >= 6) {
				values = [stop.position, stop.midPoint, stop.color.r, stop.color.g, stop.color.b, 1];
			}
			if (values && values.length === floatBuffer.length) {
				for (var i = 0; i < values.length; i += 1) {
					materializedLines[floatBuffer[i].index] = preservePresetLength ? formatGradientFloatInPlace(values[i], floatBuffer[i].line) : formatGradientFloat(values[i], floatBuffer[i].line);
				}
			}
			floatBuffer = [];
		}
		for (var lineIndex = 0; lineIndex < materializedLines.length; lineIndex += 1) {
			var line = materializedLines[lineIndex];
			if (line.indexOf('<key>Stop-') === 0) {
				flushMaterializedFloatBuffer();
				currentStopIndex = parseInt(line.replace('<key>Stop-', '').replace('</key>', ''), 10);
				currentMode = null;
			} else if (line === '<key>Stops Alpha</key>') {
				flushMaterializedFloatBuffer();
				currentMode = 'alpha';
			} else if (line === '<key>Stops Color</key>') {
				flushMaterializedFloatBuffer();
				currentMode = 'color';
			} else if (line === '<key>Stops Size</key>') {
				flushMaterializedFloatBuffer();
				if (lineIndex + 1 < materializedLines.length && materializedLines[lineIndex + 1].indexOf('<int') === 0) {
					materializedLines[lineIndex + 1] = formatGradientInt(presetSize, materializedLines[lineIndex + 1], presetSize);
				}
			} else if (line === '</array>') {
				flushMaterializedFloatBuffer();
			} else if (currentMode && line.indexOf('<float>') === 0) {
				floatBuffer.push({ index: lineIndex, line: line });
			}
		}
		flushMaterializedFloatBuffer();
		outputString = materializedLines.join(lineBreak);
		if (!preservePresetLength) {
			outputString = fixGradientPresetChunkSizes(outputString);
		}
		var tempFile;
		try {
			checkFolder(Folder.temp.fsName + '/bodymovin_gradient_ffx');
			tempFile = createFileFromBinary(Folder.temp.fsName + '/bodymovin_gradient_ffx', presetSize + 'stops.ffx', outputString);
		} catch (fileError) {
			alertPresetDebug('gradient', 'file-error', fileError.message, {
				folder: Folder.temp.fsName + '/bodymovin_gradient_ffx',
				presetSize: presetSize,
				stopCount: stops.length,
				bytes: outputString ? outputString.length : 0
			});
			return false;
		}
		var gradientProp = colorsProp && colorsProp.parentProperty ? colorsProp.parentProperty : colorsProp;
		logPresetDebug('bodymovin gradient preset prepared', {
			presetSize: presetSize,
			stopCount: stops.length,
			gradientMatchName: gradientProp && gradientProp.matchName ? gradientProp.matchName : 'unknown',
			presetPath: describePresetFile(tempFile).fsName,
			presetExists: describePresetFile(tempFile).exists,
			presetLength: describePresetFile(tempFile).length
		});
		var contentsGroup = gradientProp && gradientProp.parentProperty ? gradientProp.parentProperty : null;
		var gradientMatchName = gradientProp ? gradientProp.matchName : null;
		var expectedColorsValue = buildExpectedColorsValueFromStops(effectiveStops);
		var beforeGradientProps = collectGradientSiblings(contentsGroup, gradientMatchName);
		var beforeGradientSnapshots = collectGradientSnapshots(beforeGradientProps);
		var targetSnapshot = buildGradientTargetSnapshot(gradientMatchName, gradientProp, expectedColorsValue, time === undefined || time === null ? 0 : 1);
		var owningLayer = getOwningLayer(gradientProp);
		if (!owningLayer || !owningLayer.applyPreset || !gradientProp) {
			alertPresetDebug('gradient', 'target-error', 'No layer/applyPreset target', {
				presetSize: presetSize,
				stopCount: stops.length,
				gradientMatchName: gradientProp && gradientProp.matchName ? gradientProp.matchName : 'unknown',
				presetPath: describePresetFile(tempFile).fsName
			});
			return false;
		}
		var comp = null;
		var previousTime = null;
		var afterGradientProps;
		var afterGradientSnapshots;
		var newGradientProps;
		var newGradientSnapshots;
		var reservedSiblingIndices;
		var appliedSnapshot;
		var appliedGradientProp = gradientProp;
		var index;
		var applyStage = 'init';
		try { comp = owningLayer.containingComp; } catch (err) {}
		try { previousTime = comp ? comp.time : null; } catch (err2) {}
		try {
			applyStage = 'set-time';
			if (comp && time !== undefined && time !== null) setCompTimeSafe(comp, time / frameRate);
			applyStage = 'deselect-properties';
			deselectCompProperties(comp);
			applyStage = 'deselect-layers';
			deselectCompLayers(comp);
			applyStage = 'open-viewer';
			deselectAllInViewer(comp);
			applyStage = 'select-layer';
			try { owningLayer.selected = true; } catch (layerError) {}
			applyStage = 'select-gradient';
			try { gradientProp.selected = true; } catch (selectError) {}
			applyStage = 'apply-preset';
			owningLayer.applyPreset(tempFile);
			applyStage = 'collect-after';
			afterGradientProps = collectGradientSiblings(contentsGroup, gradientMatchName);
			afterGradientSnapshots = collectGradientSnapshots(afterGradientProps);
			newGradientProps = [];
			for (index = 0; index < afterGradientProps.length; index += 1) {
				if (!arrayContainsReference(beforeGradientProps, afterGradientProps[index])) {
					newGradientProps.push(afterGradientProps[index]);
				}
			}
			newGradientSnapshots = collectGradientSnapshots(newGradientProps);
			reservedSiblingIndices = selectReservedSiblingSnapshotIndices(beforeGradientSnapshots, afterGradientSnapshots);
			logPresetDebug('bodymovin gradient preset applied', {
				presetSize: presetSize,
				beforeSiblings: beforeGradientProps.length,
				afterSiblings: afterGradientProps.length,
				newSiblings: newGradientProps.length,
				layer: owningLayer && owningLayer.name ? owningLayer.name : 'unknown'
			});
			applyStage = 'select-new-gradient';
			if (newGradientProps.length === 1) {
				appliedGradientProp = newGradientProps[0];
			} else if (newGradientProps.length > 1) {
				appliedGradientProp = pickSemanticallyMatchedGradientProperty(newGradientSnapshots, [], targetSnapshot, newGradientProps);
			}
			if (!appliedGradientProp || appliedGradientProp === gradientProp) {
				appliedGradientProp = pickSemanticallyMatchedGradientProperty(afterGradientSnapshots, reservedSiblingIndices, targetSnapshot, null) || appliedGradientProp;
			}
			applyStage = 'remap-gradient';
			if (appliedGradientProp && appliedGradientProp !== gradientProp) {
				addElement(elementId, appliedGradientProp);
				colorsProp = appliedGradientProp.property('Colors');
			}
			applyStage = 'validate-gradient';
			appliedSnapshot = buildGradientPropertySnapshot(appliedGradientProp);
			if (hasMeaningfulGradientSnapshotMismatch(appliedSnapshot, targetSnapshot)) {
				logPresetDebug('bodymovin gradient preset mismatch', {
					presetSize: presetSize,
					stopCount: stops.length,
					expectedLength: expectedColorsValue.length,
					actualLength: appliedSnapshot && appliedSnapshot.colorsValue && appliedSnapshot.colorsValue.length !== undefined ? appliedSnapshot.colorsValue.length : 'unknown',
					colorsNumKeys: appliedSnapshot ? appliedSnapshot.colorsNumKeys : 'unknown'
				});
			}
			applyStage = 'restore-time';
			if (comp && previousTime !== null) setCompTimeSafe(comp, previousTime);
			applyStage = 'cleanup-selection';
			try { appliedGradientProp.selected = false; } catch (clearError) {}
			try { gradientProp.selected = false; } catch (clearOldError) {}
			try { if (colorsProp) colorsProp.selected = false; } catch (clearColorError) {}
			try { owningLayer.selected = false; } catch (clearLayerError) {}
			deselectAllInViewer(comp);
			return true;
		} catch (applyError) {
			try { if (comp && previousTime !== null) setCompTimeSafe(comp, previousTime); } catch (timeError) {}
			try { gradientProp.selected = false; } catch (clearSelectedError) {}
			try { colorsProp.selected = false; } catch (clearColorSelectedError) {}
			try { owningLayer.selected = false; } catch (clearSelectedLayerError) {}
			deselectAllInViewer(comp);
			logPresetDebug('bodymovin gradient preset failed', {
				presetSize: presetSize,
				stopCount: stops.length,
				gradientMatchName: gradientProp && gradientProp.matchName ? gradientProp.matchName : 'unknown',
				layer: owningLayer && owningLayer.name ? owningLayer.name : 'unknown',
				presetPath: describePresetFile(tempFile).fsName,
				presetExists: describePresetFile(tempFile).exists,
				presetLength: describePresetFile(tempFile).length,
				error: applyError.message
			});
			alertPresetDebug('gradient', applyStage === 'apply-preset' ? 'applyPreset-error' : 'post-apply-error', applyError.message, {
				stage: applyStage,
				presetSize: presetSize,
				stopCount: stops.length,
				gradientMatchName: gradientProp && gradientProp.matchName ? gradientProp.matchName : 'unknown',
				layer: owningLayer && owningLayer.name ? owningLayer.name : 'unknown',
				presetPath: describePresetFile(tempFile).fsName,
				presetExists: describePresetFile(tempFile).exists,
				presetLength: describePresetFile(tempFile).length,
				outputLength: outputString ? outputString.length : 0,
				beforeSiblings: beforeGradientProps ? beforeGradientProps.length : 'unknown',
				afterSiblings: afterGradientProps ? afterGradientProps.length : 'unknown',
				time: time === undefined || time === null ? 'static' : time
			});
			bm_eventDispatcher.log(applyError.message);
		}
		return false;
	}


	function getElementById(id) {
		if(elements[id]) {
			return elements[id].element;
		}
		return null;
	}

	function getOwnerLayerId(id) {
		if (elements[id]) {
			return elements[id].ownerLayerId;
		}
		return null;
	}

	function addElement(id, element, ownerLayerId) {
		elements[id] = {
			element: element,
			ownerLayerId: ownerLayerId || id
		}
	}

	function addChildElement(id, element, containerId) {
		addElement(id, element, getOwnerLayerId(containerId));
	}

	function createFolder(name) {
		name = name || 'Imported_Lottie_Animation';
		mainFolder = app.project.items.addFolder(name);
	}


	function createComp(name, width, height, duration, id) {
		name = name || 'Lottie_Main_Comp';
		var comp = app.project.items.addComp(name, width, height, 1, duration / frameRate, frameRate);
		addElement(id, comp);
		comp.parentFolder = mainFolder;
		//'bm_charHelper', 1000, 1000, 1, 1, 1
	}

	function setCompWorkArea(inPoint, outPoint, id) {
		var destComp = getElementById(id);
		destComp.workAreaStart = inPoint;
		destComp.workAreaDuration = Math.max(0.1, outPoint - inPoint);
	}

	function initializeLayerDefaults(layer) {
		var transform = layer.property("ADBE Transform Group");
		if (!transform) {
			return;
		}
		transform.property("ADBE Anchor Point").setValue([0, 0, 0]);
		transform.property("ADBE Position").setValue([0, 0, 0]);
		transform.property("ADBE Scale").setValue([100, 100, 100]);
		transform.property("ADBE Opacity").setValue(100);
		transform.property("ADBE Rotate Z").setValue(0);
	}

	function createNull(duration, elementId, parentCompId) {
		var comp = getElementById(parentCompId);

		var element = comp.layers.addNull(duration / frameRate);
		initializeLayerDefaults(element);
		addElement(elementId, element, elementId);
	}

	function createSolid(color, name, width, height, duration, elementId, parentCompId) {
		var comp = getElementById(parentCompId);
		// comp.layers.addSolid(color, name, width, height, 1, duration);

		var element = comp.layers.addSolid(color, name, width, height, 1, duration / frameRate);
		initializeLayerDefaults(element);
		addElement(elementId, element, elementId);
	}

	function createShapeLayer(elementId, parentCompId) {
		var comp = getElementById(parentCompId);

		var element = comp.layers.addShape();
		initializeLayerDefaults(element);
		addElement(elementId, element, elementId);
	}

	function createTextLayer(elementId, parentCompId) {
		var comp = getElementById(parentCompId);

		var element = comp.layers.addText('');
		initializeLayerDefaults(element);
		addElement(elementId, element, elementId);
	}

	function addComposition(compSourceId, parentCompId, elementId) {
		var comp = getElementById(compSourceId);
		var parentComp = getElementById(parentCompId);
		var compLayer = parentComp.layers.add(comp);
		initializeLayerDefaults(compLayer);
		addElement(elementId, compLayer, elementId);
	}

	function addImageLayer(imageSourceId, parentCompId, elementId) {
		var image = getElementById(imageSourceId);
		var parentComp = getElementById(parentCompId);
		var imageLayer = parentComp.layers.add(image);
		initializeLayerDefaults(imageLayer);
		addElement(elementId, imageLayer, elementId);
	}

	function setFrameRate(value) {
		frameRate = value;
	}

	function setElementTemporalKeyAtIndex(propertyName, index, inInfluences, inSpeeds, outInfluences, outSpeeds, elementId) {
		var property = resolveElementPropertyTarget(elementId, propertyName);
		var inEases = [];
		var outEases = [];
		for (var i = 0; i < inInfluences.length; i += 1) {
			var easeIn = new KeyframeEase(inSpeeds[i], inInfluences[i]);
			inEases.push(easeIn);
			var easeOut = new KeyframeEase(outSpeeds[i], outInfluences[i]);
			outEases.push(easeOut);
		}
		property.setTemporalEaseAtKey(index, inEases, outEases);

	}

	function disableAutoBezierAtKey(propertyName, index, elementId) {
		var property = resolveElementPropertyTarget(elementId, propertyName);
		if (property.setTemporalAutoBezierAtKey) {
			property.setTemporalAutoBezierAtKey(index, false);
		}
		if (property.setTemporalContinuousAtKey) {
			property.setTemporalContinuousAtKey(index, false);
		}
		var isSpatial = typeof property.isSpatial === 'function' ? property.isSpatial() : property.isSpatial;
		if (isSpatial) {
			if (property.setSpatialAutoBezierAtKey) {
				property.setSpatialAutoBezierAtKey(index, false);
			}
			if (property.setSpatialContinuousAtKey) {
				property.setSpatialContinuousAtKey(index, false);
			}
		}
	}

	var keyInterpolatioTypes = {
		1: KeyframeInterpolationType.LINEAR,
		2: KeyframeInterpolationType.BEZIER,
		3: KeyframeInterpolationType.HOLD,
	}

	function getKeyInterpolationType(type) {
		return keyInterpolatioTypes[type] || keyInterpolatioTypes[1];
	}

	function setInterpolationTypeAtKey(propertyName, index, elementId, type) {
		var property = resolveElementPropertyTarget(elementId, propertyName);
		property.setInterpolationTypeAtKey(index, getKeyInterpolationType(2), getKeyInterpolationType(type));
	}

	function separateDimensions(elementId) {
		var element = getElementById(elementId);
		var property = element.property('Position');
		property.dimensionsSeparated = true;
	}

	function setSpatialTangentsAtKey(propertyName, index, inTangents, outTangents, elementId) {
		var property = resolveElementPropertyTarget(elementId, propertyName);
		property.setSpatialTangentsAtKey(index, inTangents, outTangents);
	}

	function formatValue(propertyName, value) {
		if (typeof value === 'object' && value.i) {
			var sVerts= value.v;
			var sITans= value.i;
			var sOTans = value.o;
			var sShape = new Shape(); 
			sShape.vertices = sVerts; 
			sShape.inTangents = sITans; 
			sShape.outTangents = sOTans; 
			sShape.closed = value.c;
			return sShape;
		} else {
			return value;
		}
	}

	function isMeaningfulName(value) {
		return value !== undefined && value !== null && value !== 'undefined' && value !== 'null' && value !== '';
	}

	function resolveElementPropertyTarget(elementId, propertyName) {
		var element = getElementById(elementId);
		if (!element) {
			return null;
		}
		if (propertyName === '__self__' || propertyName === '') {
			return element;
		}
		if (element.property) {
			var elementProperty = element.property(propertyName);
			if (elementProperty) {
				return elementProperty;
			}
		}
		return element[propertyName];
	}

	function setElementPropertyValue(propertyName, value, elementId) {
		var element = getElementById(elementId);
		var target;
		if (propertyName === 'name') {
			if (isMeaningfulName(value)) {
				element[propertyName] = decodeURIComponent(value);
			}
		} else if (propertyName === 'Gradient Point Count') {
			gradientPointCounts[elementId] = Number(value) || 0;
		} else if (propertyName === 'Colors') {
			target = resolveElementPropertyTarget(elementId, propertyName);
			applyGradientPresetToColors(target, value, null, elementId);
		} else {
			target = resolveElementPropertyTarget(elementId, propertyName);
			target.setValue(formatValue(propertyName, value));
		}
	}

	function setElementPropertyExpression(propertyName, value, elementId) {
		var target = resolveElementPropertyTarget(elementId, propertyName);
		// element[propertyName].expression = 'time';
		target.expression = decodeURIComponent(value);
	}

	function setElementKey(propertyName, time, value, elementId) {
		var target = resolveElementPropertyTarget(elementId, propertyName);
		if (propertyName === 'Colors') {
			applyGradientPresetToColors(target, value, time, elementId);
		} else {
			target.setValueAtTime(time / frameRate, formatValue(propertyName, value));
		}
	}


	function setLayerParent(layerId, parentLayerId) {
		var layer = getElementById(layerId);
		var parent = getElementById(parentLayerId);
		layer.setParentWithJump(parent);
	}

	function deselectAllInViewer(comp) {
		if (!comp || !comp.openInViewer) {
			return;
		}
		comp.openInViewer();
		app.executeCommand(2004);
	}

	function collectGradientSiblings(contentsGroup, gradientMatchName) {
		return collectGradientPropertiesByMatchName(contentsGroup, gradientMatchName);
	}

	function getContentsGroup(element) {
		if (!element || !element.property) {
			return null;
		}
		return element.property("Contents");
	}

	function getGradientMatchName(gradientNode) {
		if (!gradientNode || !gradientNode.ty) {
			return null;
		}
		if (gradientNode.ty === 'gf') {
			return 'ADBE Vector Graphic - G-Fill';
		}
		if (gradientNode.ty === 'gs') {
			return 'ADBE Vector Graphic - G-Stroke';
		}
		return null;
	}

	function collectGradientProperties(contentsGroup) {
		var index;
		var property;
		var results = [];
		if (!contentsGroup) {
			return results;
		}
		for (index = 1; index <= contentsGroup.numProperties; index += 1) {
			property = contentsGroup.property(index);
			if (
				property &&
				(property.matchName === 'ADBE Vector Graphic - G-Fill' || property.matchName === 'ADBE Vector Graphic - G-Stroke')
			) {
				results.push(property);
			}
		}
		return results;
	}

	function collectGradientPropertiesByMatchName(contentsGroup, gradientMatchName) {
		var index;
		var property;
		var results = [];
		if (!contentsGroup || !gradientMatchName) {
			return results;
		}
		for (index = 1; index <= contentsGroup.numProperties; index += 1) {
			property = contentsGroup.property(index);
			if (property && property.matchName === gradientMatchName) {
				results.push(property);
			}
		}
		return results;
	}



	function safeGetProperty(element, propertyName) {
		if (!element || !element.property) {
			return null;
		}
		try {
			return element.property(propertyName);
		} catch (error) {
			return null;
		}
	}

	function getGradientNodeComparableValue(value) {
		if (value === undefined || value === null) {
			return null;
		}
		if (typeof value !== 'object') {
			return value;
		}
		if (value.a === 0 && value.k !== undefined) {
			return value.k;
		}
		if (value.k !== undefined && value.k instanceof Array) {
			if (value.k.length && value.k[0] && value.k[0].s !== undefined) {
				return value.k[0].s;
			}
			return value.k;
		}
		return null;
	}

	function getGradientColorComparableValue(gradientNode) {
		if (!gradientNode || !gradientNode.g) {
			return null;
		}
		if (gradientNode.g.k && gradientNode.g.k.k !== undefined) {
			return getGradientNodeComparableValue(gradientNode.g.k);
		}
		return getGradientNodeComparableValue(gradientNode.g);
	}

	function setGradientPropertyValue(property, propertyName, value) {
		var targetProperty;
		if (value === undefined || value === null) {
			return;
		}
		targetProperty = safeGetProperty(property, propertyName);
		if (!targetProperty || !targetProperty.setValue) {
			return;
		}
		try {
			targetProperty.setValue(formatValue(propertyName, value));
		} catch (error) {
			if (bm_eventDispatcher && bm_eventDispatcher.log) {
				bm_eventDispatcher.log('gradient property sync failed: ' + propertyName + ', error=' + error.message);
			}
		}
	}

	function syncStaticGradientPropertySurfaces(property, gradientNode) {
		if (!property || !gradientNode) {
			return;
		}
		if (gradientNode.t !== undefined) {
			setGradientPropertyValue(property, 'Type', gradientNode.t);
		}
		if (gradientNode.s && gradientNode.s.a !== 1) {
			setGradientPropertyValue(property, 'Start Point', gradientNode.s.k !== undefined ? gradientNode.s.k : gradientNode.s);
		}
		if (gradientNode.e && gradientNode.e.a !== 1) {
			setGradientPropertyValue(property, 'End Point', gradientNode.e.k !== undefined ? gradientNode.e.k : gradientNode.e);
		}
		if (gradientNode.o && gradientNode.o.a !== 1) {
			setGradientPropertyValue(property, 'Opacity', gradientNode.o.k !== undefined ? gradientNode.o.k : gradientNode.o);
		}
		if (gradientNode.h && gradientNode.h.a !== 1) {
			setGradientPropertyValue(property, 'Highlight Length', gradientNode.h.k !== undefined ? gradientNode.h.k : gradientNode.h);
		}
		if (gradientNode.a && gradientNode.a.a !== 1) {
			setGradientPropertyValue(property, 'Highlight Angle', gradientNode.a.k !== undefined ? gradientNode.a.k : gradientNode.a);
		}
		if (gradientNode.w && gradientNode.w.a !== 1) {
			setGradientPropertyValue(property, 'Stroke Width', gradientNode.w.k !== undefined ? gradientNode.w.k : gradientNode.w);
		}
		if (gradientNode.ml && gradientNode.ml.a !== 1) {
			setGradientPropertyValue(property, 'Miter Limit', gradientNode.ml.k !== undefined ? gradientNode.ml.k : gradientNode.ml);
		}
	}

	function movePropertyToPlaceholderSlot(property, placeholderProperty) {
		var targetIndex;
		if (!property || !placeholderProperty || property === placeholderProperty || !property.moveTo) {
			return;
		}
		targetIndex = placeholderProperty.propertyIndex;
		if (targetIndex === undefined || targetIndex === null || property.propertyIndex === targetIndex) {
			return;
		}
		try {
			property.moveTo(targetIndex);
		} catch (error) {
			if (bm_eventDispatcher && bm_eventDispatcher.log) {
				bm_eventDispatcher.log('gradient reorder failed: ' + error.message);
			}
		}
	}

	function propertyInList(target, properties) {
		var index;
		for (index = 0; index < properties.length; index += 1) {
			if (properties[index] === target) {
				return true;
			}
		}
		return false;
	}

	function findNewGradientProperties(beforeProperties, afterProperties) {
		var index;
		var results = [];
		for (index = 0; index < afterProperties.length; index += 1) {
			if (!propertyInList(afterProperties[index], beforeProperties)) {
				results.push(afterProperties[index]);
			}
		}
		return results;
	}

	function pickAppliedGradientProperty(gradientMatchName, placeholderProperty, newGradientProperties, allGradientProperties) {
		var index;
		for (index = newGradientProperties.length - 1; index >= 0; index -= 1) {
			if (newGradientProperties[index].matchName === gradientMatchName) {
				return newGradientProperties[index];
			}
		}
		if (placeholderProperty && placeholderProperty.matchName === gradientMatchName) {
			return placeholderProperty;
		}
		for (index = allGradientProperties.length - 1; index >= 0; index -= 1) {
			if (allGradientProperties[index].matchName === gradientMatchName) {
				return allGradientProperties[index];
			}
		}
		return null;
	}

	function removeGradientProperties(properties, keepProperty) {
		var index;
		for (index = properties.length - 1; index >= 0; index -= 1) {
			if (properties[index] !== keepProperty && properties[index] && properties[index].remove) {
				properties[index].remove();
			}
		}
	}


	function applyGradientPreset(elementId, ownerLayerOrContainerId, gradientNode, gradientName, gradientImportPolicy) {
		var ownerLayerId = getOwnerLayerId(ownerLayerOrContainerId) || ownerLayerOrContainerId;
		var layer = getElementById(ownerLayerId);
		var container = getElementById(ownerLayerOrContainerId);
		var contentsGroup = getContentsGroup(container);
		var placeholderProperty = getElementById(elementId);
		var colorsValue = getGradientColorComparableValue(gradientNode);
		var colorsProp = placeholderProperty ? placeholderProperty.property('Colors') : null;
		var gradientMatchName = getGradientMatchName(gradientNode);
		var beforeGradientProperties = collectGradientProperties(contentsGroup);
		var afterGradientProperties;
		var newGradientProperties;
		var appliedProperty;
		var index;
		if (!layer || !placeholderProperty || !colorsProp || !colorsValue) {
			emitGradientFailureAlert(gradientNode, gradientName, layer ? layer.name : '');
			return { status: 'target_missing' };
		}
		try {
			gradientPointCounts[elementId] = gradientNode && gradientNode.g && gradientNode.g.p ? Number(gradientNode.g.p) : 0;
			if (!applyGradientPresetToColors(colorsProp, colorsValue, null, elementId)) {
				emitGradientFailureAlert(gradientNode, gradientName, layer.name);
				return { status: 'apply_error', error: 'template preset failed' };
			}
		} catch (error) {
			if (bm_eventDispatcher && bm_eventDispatcher.log) {
				bm_eventDispatcher.log('gradient template preset failed: ' + error.message);
			}
			emitGradientFailureAlert(gradientNode, gradientName, layer.name);
			return { status: 'apply_error', error: error.message };
		}
		afterGradientProperties = collectGradientProperties(contentsGroup);
		newGradientProperties = findNewGradientProperties(beforeGradientProperties, afterGradientProperties);
		for (index = newGradientProperties.length - 1; index >= 0; index -= 1) {
			if (newGradientProperties[index].matchName === gradientMatchName) {
				appliedProperty = newGradientProperties[index];
				break;
			}
		}
		if (!appliedProperty) {
			appliedProperty = placeholderProperty;
		}
		removeGradientProperties(newGradientProperties, appliedProperty);
		if (appliedProperty && placeholderProperty && appliedProperty !== placeholderProperty) {
			movePropertyToPlaceholderSlot(appliedProperty, placeholderProperty);
		}
		if (appliedProperty && appliedProperty !== placeholderProperty && placeholderProperty && placeholderProperty.remove) {
			placeholderProperty.remove();
		}
		if (appliedProperty) {
			syncStaticGradientPropertySurfaces(appliedProperty, gradientNode);
			addChildElement(elementId, appliedProperty, ownerLayerOrContainerId);
		}
		return { status: 'applied', ownerLayerId: ownerLayerId, rebound: appliedProperty ? true : false };
	}

	function setLayerStartTime(layerId, time) {
		var layer = getElementById(layerId);
		layer.startTime = time / frameRate;
	}

	function setLayerInPoint(layerId, time) {
		var layer = getElementById(layerId);
		layer.inPoint = time / frameRate;
	}

	function setLayerName(layerId, name) {
		var layer = getElementById(layerId);
		layer.name = decodeURIComponent(name);
	}

	function setElementAsDisabled(elementId, name) {
		var element = getElementById(elementId);
		element.enabled = false;
	}

	function setLayerOutPoint(layerId, time) {
		var layer = getElementById(layerId);
		layer.outPoint = time / frameRate;
	}

	function setLayerStretch(layerId, stretch) {
		var layer = getElementById(layerId);
		layer.stretch = stretch;
	}

	function createShapeGroup(elementId, containerId) {
		var element = getElementById(containerId);
		var property = element.property("Contents");
		var elementProperty = property.addProperty("ADBE Vector Group");
		addChildElement(elementId, elementProperty, containerId);
	}

	function createRectangle(elementId, containerId) {
		var element = getElementById(containerId);
		var property = element.property("Contents");
		var elementProperty = property.addProperty("ADBE Vector Shape - Rect");
		addChildElement(elementId, elementProperty, containerId);
	}

	function createEllipse(elementId, containerId) {
		var element = getElementById(containerId);
		var property = element.property("Contents");
		var elementProperty = property.addProperty("ADBE Vector Shape - Ellipse");
		addChildElement(elementId, elementProperty, containerId);
	}

	function createStar(elementId, containerId) {
		var element = getElementById(containerId);
		var property = element.property("Contents");
		var elementProperty = property.addProperty("ADBE Vector Shape - Star");
		addChildElement(elementId, elementProperty, containerId);
	}

	function createFill(elementId, containerId) {
		var element = getElementById(containerId);
		var property = element.property("Contents");
		var elementProperty = property.addProperty("ADBE Vector Graphic - Fill");
		addChildElement(elementId, elementProperty, containerId);
	}

	function createGradientFill(elementId, containerId) {
		var element = getElementById(containerId);
		var property = element.property("Contents");
		var elementProperty = property.addProperty("ADBE Vector Graphic - G-Fill");
		addChildElement(elementId, elementProperty, containerId);
	}

	function createGradientStroke(elementId, containerId) {
		var element = getElementById(containerId);
		var property = element.property("Contents");
		var elementProperty = property.addProperty("ADBE Vector Graphic - G-Stroke");
		addChildElement(elementId, elementProperty, containerId);
	}

	function getOrCreateStrokeDashesGroup(strokeProperty) {
		var dashesGroup = strokeProperty ? strokeProperty.property("Dashes") : null;
		if (!dashesGroup && strokeProperty && strokeProperty.addProperty) {
			try {
				dashesGroup = strokeProperty.addProperty("ADBE Vector Stroke Dashes");
			} catch (err) {
				dashesGroup = strokeProperty.property("Dashes");
			}
		}
		return dashesGroup;
	}

	function createStrokeDashProperty(elementId, strokeId, dashType) {
		var strokeProperty = getElementById(strokeId);
		var dashesGroup = getOrCreateStrokeDashesGroup(strokeProperty);
		var matchName;
		var dashProperty;
		if (!dashesGroup || !dashesGroup.addProperty) {
			return;
		}
		if (dashType === 'g') {
			matchName = "ADBE Vector Stroke Gap";
		} else if (dashType === 'o') {
			matchName = "ADBE Vector Stroke Offset";
		} else {
			matchName = "ADBE Vector Stroke Dash";
		}
		dashProperty = dashesGroup.addProperty(matchName);
		addElement(elementId, dashProperty, getOwnerLayerId(strokeId));
	}

	function createStroke(elementId, containerId) {
		var element = getElementById(containerId);
		var property = element.property("Contents");
		var elementProperty = property.addProperty("ADBE Vector Graphic - Stroke");
		addChildElement(elementId, elementProperty, containerId);
	}

	function createRepeater(elementId, containerId) {
		var element = getElementById(containerId);
		var property = element.property("Contents");
		var elementProperty = property.addProperty("ADBE Vector Filter - Repeater");
		addChildElement(elementId, elementProperty, containerId);
	}

	function createRoundedCorners(elementId, containerId) {
		var element = getElementById(containerId);
		var property = element.property("Contents");
		var elementProperty = property.addProperty("ADBE Vector Filter - RC");
		addChildElement(elementId, elementProperty, containerId);
	}

	function createTrimPath(elementId, containerId) {
		var element = getElementById(containerId);
		var property = element.property("Contents");
		var elementProperty = property.addProperty("ADBE Vector Filter - Trim");
		addChildElement(elementId, elementProperty, containerId);
	}

	function createShape(elementId, containerId) {
		var element = getElementById(containerId);
		var property = element.property("Contents");
		var elementProperty = property.addProperty("ADBE Vector Shape - Group");
		addChildElement(elementId, elementProperty, containerId);
	}

	function getJustification(value) {
        switch (value) {
        case 0:
            return ParagraphJustification.LEFT_JUSTIFY;
        case 1:
            return ParagraphJustification.RIGHT_JUSTIFY;
        case 2:
            return ParagraphJustification.CENTER_JUSTIFY;
        case 3:
            return ParagraphJustification.FULL_JUSTIFY_LASTLINE_LEFT;
        case 4:
            return ParagraphJustification.FULL_JUSTIFY_LASTLINE_RIGHT;
        case 5:
            return ParagraphJustification.FULL_JUSTIFY_LASTLINE_CENTER;
        case 6:
            return ParagraphJustification.FULL_JUSTIFY_LASTLINE_FULL;
        default:
            return ParagraphJustification.LEFT_JUSTIFY;
        }
    }

    function buildTextDocument(textDocument, text, fontSize, font, fillColor, tracking, justification, baselineShift) {
    	try {
    		textDocument.text = text;
    		textDocument.justification = getJustification(justification);
    		textDocument.font = decodeURIComponent(font);
    		textDocument.baselineShift = baselineShift;
    		textDocument.fontSize = fontSize;
    		textDocument.fillColor = fillColor;
    		textDocument.tracking = tracking;
    	} catch(error) {
    		bm_eventDispatcher.log(error.message)
    	}
    }

	function setTextDocumentValue(sourceTextId, text, fontSize, font, fillColor, tracking, justification, baselineShift) {
		var layer = getElementById(sourceTextId);
		var textDocument = new TextDocument(text);
		layer.property("Source Text").setValue(textDocument);
		textDocument = layer.property("Source Text").value;
		buildTextDocument(textDocument, text, fontSize, font, fillColor, tracking, justification, baselineShift)
		layer.property("Source Text").setValue(textDocument);
	}

    function setTextDocumentValueAtTime(sourceTextId, time, text, fontSize, font, fillColor, tracking, justification, baselineShift) {
    	var layer = getElementById(sourceTextId);
    	var textDocument = new TextDocument(text);
    	layer.property("Source Text").setValueAtTime(time / frameRate, textDocument);
    	textDocument = layer.property("Source Text").value;
    	buildTextDocument(textDocument, text, fontSize, font, fillColor, tracking, justification, baselineShift)
    	layer.property("Source Text").setValueAtTime(time / frameRate, textDocument);
    }

	var maskModes = {
		a: MaskMode.ADD,
		s: MaskMode.SUBTRACT,
		i: MaskMode.INTERSECT,
		l: MaskMode.LIGHTEN,
		d: MaskMode.DARKEN,
		f: MaskMode.DIFFERENCE,
	}

	var trackMatteModes = {
		1: TrackMatteType.ALPHA,
		2: TrackMatteType.ALPHA_INVERTED,
		3: TrackMatteType.LUMA,
		4: TrackMatteType.LUMA_INVERTED,
	}


	function getMaskMode(mode) {
		return maskModes[mode] || maskModes.a;
	}

	function getTrackMatteMode(mode) {
		return trackMatteModes[mode] || trackMatteModes[1];
	}

	function createMask(maskId, layerId, maskMode, isInverted) {
		var element = getElementById(layerId);
		var mask = element.Masks.addProperty("Mask");
		addElement(maskId, mask);
		mask.maskMode = getMaskMode(maskMode);
		mask.inverted = isInverted;
	}

	function setTrackMatte(layerId, trackMatteMode) {
		var element = getElementById(layerId);
		element.trackMatteType = getTrackMatteMode(trackMatteMode);
	}

	function assignIdToProp(propName, elementId, containerId) {
		var element = getElementById(containerId);
		var elementProperty = element.property(propName);
		addElement(elementId, elementProperty);
	}

	function importFile(jsonPath, fileRelativePath, assetId) {
		var importFileOptions = new ImportOptions();
		var file = new File(decodeURIComponent(jsonPath));
		file.changePath(decodeURIComponent(fileRelativePath));
		if (file.exists) {
			importFileOptions.file = file;
		}
		var footage = app.project.importFile(importFileOptions);
		addElement(assetId, footage);
	}

	function addFootageToMainFolder(footageList) {
		var i, len = footageList.length;
		for (i = 0; i < len; i += 1) {
			var footage = getElementById(footageList[i]);
			footage.parentFolder = mainFolder;
		}
	}

	function consumeGradientImportAlerts() {
		var alerts = $.__bodymovin.__gradientImportAlerts.slice();
		$.__bodymovin.__gradientImportAlerts.length = 0;
		return alerts;
	}

	function reset() {
		elements = {};
		mainFolder = null;
		$.__bodymovin.__gradientImportAlerts.length = 0;
	}

	ob.consumeGradientImportAlerts = consumeGradientImportAlerts;
	ob.reset = reset;
	ob.createFolder = createFolder;
	ob.createComp = createComp;
	ob.setCompWorkArea = setCompWorkArea;
	ob.createNull = createNull;
	ob.createSolid = createSolid;
	ob.createShapeLayer = createShapeLayer;
	ob.createTextLayer = createTextLayer;
	ob.addComposition = addComposition;
	ob.addImageLayer = addImageLayer;
	ob.setFrameRate = setFrameRate;
	ob.setElementPropertyValue = setElementPropertyValue;
	ob.setElementPropertyExpression = setElementPropertyExpression;
	ob.setElementKey = setElementKey;
	ob.setElementTemporalKeyAtIndex = setElementTemporalKeyAtIndex;
	ob.disableAutoBezierAtKey = disableAutoBezierAtKey;
	ob.setInterpolationTypeAtKey = setInterpolationTypeAtKey;
	ob.separateDimensions = separateDimensions;
	ob.setSpatialTangentsAtKey = setSpatialTangentsAtKey;
	ob.setLayerParent = setLayerParent;
	ob.setLayerStartTime = setLayerStartTime;
	ob.setLayerStretch = setLayerStretch;
	ob.setLayerInPoint = setLayerInPoint;
	ob.setLayerName = setLayerName;
	ob.setElementAsDisabled = setElementAsDisabled;
	ob.setLayerOutPoint = setLayerOutPoint;
	ob.createShapeGroup = createShapeGroup;
	ob.createRectangle = createRectangle;
	ob.createEllipse = createEllipse;
	ob.createStar = createStar;
	ob.createFill = createFill;
	ob.createStroke = createStroke;
	ob.createStrokeDashProperty = createStrokeDashProperty;
	ob.createGradientFill = createGradientFill;
	ob.createGradientStroke = createGradientStroke;
	ob.applyGradientPreset = applyGradientPreset;
	ob.createShape = createShape;
	ob.createRepeater = createRepeater;
	ob.createRoundedCorners = createRoundedCorners;
	ob.createTrimPath = createTrimPath;
	ob.createMask = createMask;
	ob.setTrackMatte = setTrackMatte;
	ob.assignIdToProp = assignIdToProp;
	ob.importFile = importFile;
	ob.addFootageToMainFolder = addFootageToMainFolder;
	ob.setTextDocumentValue = setTextDocumentValue;
	ob.setTextDocumentValueAtTime = setTextDocumentValueAtTime;
    
    return ob;
}());