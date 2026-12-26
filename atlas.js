/* AD-TRACE: regional descriptive data and anatomical reference map.
   Data are donor-level summaries, not individual observations. */
(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const panel = $('whole-atlas');
  if (!panel) return;
  const DATA = {"abeta_area_pct":{"HIP":{"Not AD":{"median":0.0250289219374167,"n":9,"q1":0.0048038704364068,"q3":0.0272932632380952},"Low":{"median":0.022161911190619648,"n":12,"q1":0.003104950720971225,"q3":0.32607897478432374},"Intermediate":{"median":0.495991908013627,"n":21,"q1":0.250189598133059,"q3":1.30652143863355},"High":{"median":1.05020950436487,"n":42,"q1":0.5878097741269902,"q3":1.9284821239675776},"Control":{"median":0.254956296920898,"n":32,"q1":0.021453259154276625,"q3":1.0573550317980946},"AD (checked)":{"median":1.01991713865995,"n":23,"q1":0.465352605684428,"q3":2.25289885441299},"effect":0.4673913043478261},"MTG":{"Not AD":{"median":0.0011082220432272,"n":9,"q1":0.000532483542417,"q3":0.0012949619388974},"Low":{"median":0.0150008639800261,"n":12,"q1":0.00133912081591385,"q3":0.15669294872651499},"Intermediate":{"median":1.30767552133297,"n":21,"q1":0.622260667788556,"q3":2.11639554810184},"High":{"median":3.046418444054125,"n":42,"q1":1.82902718592171,"q3":4.595773714268507},"Control":{"median":0.205042347409439,"n":32,"q1":0.00124827696497985,"q3":2.217707775526333},"AD (checked)":{"median":2.50434234974592,"n":23,"q1":1.3900516161478,"q3":4.464381899777825},"effect":0.5597826086956522},"MEC":{"Not AD":{"median":0.0142916510903426,"n":9,"q1":0.0063195071868583,"q3":0.0164824390243902},"Low":{"median":0.326646847218702,"n":12,"q1":0.001674076415276675,"q3":0.716467615878679},"Intermediate":{"median":1.53339077352834,"n":20,"q1":0.6512377358900143,"q3":3.2680274564484098},"High":{"median":2.338685157774595,"n":42,"q1":1.42918204460687,"q3":2.9492796636635927},"Control":{"median":0.5622675086221335,"n":32,"q1":0.013280072959562626,"q3":2.91026880194562},"AD (checked)":{"median":1.6072489453125,"n":23,"q1":1.350932496998795,"q3":2.99450494334818},"effect":0.37771739130434784},"STG":{"Not AD":{"median":0.000202,"n":9,"q1":0.0,"q3":0.000424},"Low":{"median":0.04325,"n":12,"q1":0.00141,"q3":0.18541875000000002},"Intermediate":{"median":0.878926,"n":21,"q1":0.320487,"q3":1.8031},"High":{"median":3.030495,"n":42,"q1":1.8872499999999999,"q3":3.95518},"Control":{"median":0.2939385,"n":32,"q1":0.000552,"q3":2.05996},"AD (checked)":{"median":2.55033,"n":23,"q1":1.6899899999999999,"q3":3.616815},"effect":0.5434782608695652},"DFC":{"Not AD":{"median":0.0022255903225806,"n":9,"q1":0.0006974963041182,"q3":0.0052508200999444},"Low":{"median":0.023922928337600402,"n":12,"q1":0.0021770729898293,"q3":0.43572261289458003},"Intermediate":{"median":0.446952183090379,"n":21,"q1":0.210688391576176,"q3":0.885359117900172},"High":{"median":2.049948872628025,"n":42,"q1":0.8613675287150633,"q3":3.2993942984618876},"Control":{"median":0.2199544376580235,"n":32,"q1":0.004939724521483475,"q3":1.0302102803558535},"AD (checked)":{"median":1.5249245167557,"n":23,"q1":0.557642835849729,"q3":3.056765859748845},"effect":0.4782608695652174},"V1C":{"Not AD":{"median":0,"n":9,"q1":0.0,"q3":0.0},"Low":{"median":0.030517455,"n":12,"q1":0.000228664,"q3":0.34838375},"Intermediate":{"median":0.478503,"n":21,"q1":0.0332400999999999,"q3":1.27603},"High":{"median":1.85352,"n":42,"q1":1.1742825,"q3":2.8013624999999998},"Control":{"median":0.3840175,"n":32,"q1":0.0,"q3":1.1959175},"AD (checked)":{"median":1.45732999999999,"n":23,"q1":1.0195949999999998,"q3":2.58131},"effect":0.5815217391304348},"ESOC":{"Not AD":{"median":0,"n":9,"q1":0.0,"q3":0.0},"Low":{"median":0.11089204999999999,"n":12,"q1":0.003529267,"q3":0.5799695},"Intermediate":{"median":0.813923999999999,"n":21,"q1":0.0621965,"q3":1.31656},"High":{"median":1.63538,"n":42,"q1":1.069935,"q3":2.3658475},"Control":{"median":0.47109599999999996,"n":32,"q1":0.0,"q3":1.5653699999999975},"AD (checked)":{"median":1.19363,"n":23,"q1":0.950206,"q3":2.303765},"effect":0.48641304347826086}},"ptau_area_pct":{"HIP":{"Not AD":{"median":1.65751478490134,"n":9,"q1":0.742237823568377,"q3":2.95086367066222},"Low":{"median":1.960233659796085,"n":12,"q1":1.1320115417942849,"q3":7.9915876498311595},"Intermediate":{"median":3.32930996493438,"n":21,"q1":1.24870336048199,"q3":5.70649147884581},"High":{"median":9.148725537652414,"n":42,"q1":7.87049962798025,"q3":11.13025649418835},"Control":{"median":3.1400868177983,"n":32,"q1":1.4273952452176175,"q3":8.239020808598866},"AD (checked)":{"median":9.83836419479106,"n":23,"q1":8.168477621223985,"q3":12.752465874352001},"effect":0.6766304347826086},"MTG":{"Not AD":{"median":0.0177134809187772,"n":9,"q1":0.0135025486954265,"q3":0.0231345514465067},"Low":{"median":0.03726410188362175,"n":12,"q1":0.02432781876393062,"q3":0.0656071561381156},"Intermediate":{"median":0.0728758845507447,"n":21,"q1":0.045866304324455,"q3":0.127550187819583},"High":{"median":1.78584730992008,"n":42,"q1":0.9049199793637518,"q3":2.9662633869101476},"Control":{"median":0.08108305123592145,"n":32,"q1":0.027030059112015774,"q3":0.488648641915373},"AD (checked)":{"median":1.605939851838,"n":23,"q1":0.776813224567706,"q3":2.733385877413395},"effect":0.6983695652173914},"MEC":{"Not AD":{"median":1.17025783933083,"n":9,"q1":0.224640677947061,"q3":2.86229374352309},"Low":{"median":1.8606649276292049,"n":12,"q1":1.0835226717195838,"q3":7.953027033261008},"Intermediate":{"median":3.391343079698205,"n":20,"q1":1.0736874951466875,"q3":8.198429803136163},"High":{"median":10.8696507187224,"n":42,"q1":6.3635308988838055,"q3":15.298311269523825},"Control":{"median":3.78878075871267,"n":32,"q1":1.1153811792093449,"q3":8.606723768847726},"AD (checked)":{"median":14.1203001307232,"n":23,"q1":6.089428640600476,"q3":16.977110235434303},"effect":0.6385869565217391},"STG":{"Not AD":{"median":0.011604,"n":9,"q1":0.010737,"q3":0.041619},"Low":{"median":0.0388275,"n":12,"q1":0.017056250000000002,"q3":0.09387025},"Intermediate":{"median":0.025875,"n":21,"q1":0.009151,"q3":0.246324},"High":{"median":3.0683185,"n":42,"q1":1.34193775,"q3":5.85913675},"Control":{"median":0.0680055,"n":32,"q1":0.0139595,"q3":0.56442125},"AD (checked)":{"median":3.180589,"n":23,"q1":1.0915735,"q3":5.202883},"effect":0.6820652173913043},"DFC":{"Not AD":{"median":0.0771714223416691,"n":9,"q1":0.0245178431925814,"q3":0.146212631971278},"Low":{"median":0.11177169806327279,"n":12,"q1":0.0306218074199452,"q3":0.21629995221009402},"Intermediate":{"median":0.124999936885467,"n":21,"q1":0.0969609180451681,"q3":0.22620312954515},"High":{"median":1.1114245468386899,"n":42,"q1":0.38668993274871977,"q3":5.28254919801109},"Control":{"median":0.1185524307513965,"n":32,"q1":0.0541353740669774,"q3":0.2063946552702955},"AD (checked)":{"median":1.35593255389538,"n":23,"q1":0.4241024270529625,"q3":4.872699503248715},"effect":0.7663043478260869},"V1C":{"Not AD":{"median":0.000665,"n":9,"q1":0.0004179999999999,"q3":0.001561},"Low":{"median":0.0007165,"n":12,"q1":0.00028775000000000003,"q3":0.0027665},"Intermediate":{"median":0.003583,"n":21,"q1":0.002647,"q3":0.0120209999999999},"High":{"median":0.10108249999999999,"n":42,"q1":0.027777499999999976,"q3":0.869679},"Control":{"median":0.0031985,"n":32,"q1":0.00085925,"q3":0.012994999999999925},"AD (checked)":{"median":0.125959,"n":23,"q1":0.02794599999999995,"q3":1.228008},"effect":0.7282608695652174},"ESOC":{"Not AD":{"median":0.000643,"n":9,"q1":0.000356,"q3":0.001541},"Low":{"median":0.00072699999999995,"n":12,"q1":0.0004165,"q3":0.00564825},"Intermediate":{"median":0.004774,"n":21,"q1":0.002393,"q3":0.038904},"High":{"median":1.250164,"n":42,"q1":0.12623075,"q3":5.0936872499999994},"Control":{"median":0.0033885,"n":32,"q1":0.00070175,"q3":0.0550055},"AD (checked)":{"median":2.832175,"n":23,"q1":0.09895999999999999,"q3":5.7201265},"effect":0.7119565217391305}},"iba1_area_pct":{"HIP":{"Not AD":{"median":2.36641037450066,"n":9,"q1":1.156664257514,"q3":4.71836918780952},"Low":{"median":3.259669487222015,"n":12,"q1":2.4971360103990574,"q3":3.864751913279585},"Intermediate":{"median":3.88027260630373,"n":21,"q1":2.74160987628866,"q3":4.90899024553505},"High":{"median":2.843671454190435,"n":42,"q1":1.8352565360292825,"q3":4.44622653510478},"Control":{"median":3.221780080878005,"n":32,"q1":2.3525455236371076,"q3":4.485152327571813},"AD (checked)":{"median":2.67042527724665,"n":23,"q1":1.9016434755940148,"q3":4.726159643437795},"effect":-0.08152173913043478},"MTG":{"Not AD":{"median":3.44424651271582,"n":9,"q1":2.47517476757055,"q3":4.2369408802139},"Low":{"median":2.82268958977411,"n":12,"q1":2.54579469778978,"q3":3.8758779973698028},"Intermediate":{"median":3.78024990352628,"n":21,"q1":2.74012890928068,"q3":4.12342418789043},"High":{"median":3.60300850362083,"n":42,"q1":1.8613771587595376,"q3":5.763625245652707},"Control":{"median":3.063018327007915,"n":32,"q1":2.4537064157752724,"q3":4.01230221843753},"AD (checked)":{"median":4.04095418786928,"n":23,"q1":2.692833797437395,"q3":5.52547050563151},"effect":0.25},"MEC":{"Not AD":{"median":1.84756598130841,"n":9,"q1":0.995542459273798,"q3":3.79072},"Low":{"median":3.27946617474955,"n":12,"q1":2.06797088947087,"q3":4.05955256997612},"Intermediate":{"median":3.0830649609549248,"n":20,"q1":1.9375313271738401,"q3":3.73965476285202},"High":{"median":2.15153792894581,"n":42,"q1":1.3846842107935724,"q3":3.7483422583570825},"Control":{"median":2.7916202569411297,"n":32,"q1":1.6878825804264999,"q3":3.708887668024435},"AD (checked)":{"median":2.27668621181262,"n":23,"q1":1.2627371794380648,"q3":3.649913928478875},"effect":-0.10869565217391304},"STG":{"Not AD":{"median":2.54385,"n":9,"q1":2.17472,"q3":3.92949},"Low":{"median":3.0174950000000003,"n":12,"q1":2.091995,"q3":4.381125},"Intermediate":{"median":3.29582,"n":21,"q1":1.7037,"q3":4.4831},"High":{"median":2.45568,"n":42,"q1":1.758655,"q3":3.6722075000000003},"Control":{"median":2.575345,"n":32,"q1":1.9767575000000002,"q3":3.9745399999999997},"AD (checked)":{"median":2.68852,"n":23,"q1":2.202765,"q3":4.6169150000000005},"effect":0.08967391304347826},"DFC":{"Not AD":{"median":1.96130181051265,"n":9,"q1":1.75378919389053,"q3":2.06636403870967},"Low":{"median":2.41432123269532,"n":12,"q1":1.7022441810422275,"q3":3.7461720169112027},"Intermediate":{"median":2.51846333527696,"n":21,"q1":1.99428974182444,"q3":3.79792403789224},"High":{"median":2.6579160079802397,"n":42,"q1":1.6041066120981375,"q3":3.977115169058245},"Control":{"median":2.04704745547466,"n":32,"q1":1.573550764136755,"q3":3.13722006625314},"AD (checked)":{"median":3.05369015072083,"n":23,"q1":2.09533963377319,"q3":4.3399363327640295},"effect":0.34782608695652173},"V1C":{"Not AD":{"median":0.754701,"n":9,"q1":0.508853,"q3":1.00464},"Low":{"median":1.309945,"n":12,"q1":0.8686215,"q3":2.3254275},"Intermediate":{"median":1.19601,"n":21,"q1":0.861543,"q3":2.44574},"High":{"median":1.3551549999999999,"n":42,"q1":0.7798465,"q3":1.93614},"Control":{"median":1.165705,"n":32,"q1":0.7461352499999997,"q3":2.2599875000000003},"AD (checked)":{"median":1.41214,"n":23,"q1":1.05275,"q3":2.150795},"effect":0.10869565217391304},"ESOC":{"Not AD":{"median":0.79796,"n":9,"q1":0.535793,"q3":1.05518},"Low":{"median":1.338905,"n":12,"q1":0.953844,"q3":2.2707775},"Intermediate":{"median":1.20718,"n":21,"q1":1.01951,"q3":1.93574},"High":{"median":1.295235,"n":42,"q1":0.774823,"q3":1.9521475},"Control":{"median":1.1895250000000002,"n":32,"q1":0.791511,"q3":2.1976400000000003},"AD (checked)":{"median":1.43760999999999,"n":23,"q1":1.080505,"q3":2.009125},"effect":0.11956521739130435}},"gfap_area_pct":{"HIP":{"Not AD":{"median":20.227895465958,"n":9,"q1":13.1262378449388,"q3":24.6384494574792},"Low":{"median":16.127500667821252,"n":12,"q1":11.903285656060776,"q3":23.8274054405592},"Intermediate":{"median":15.0067942708006,"n":21,"q1":12.1853663823435,"q3":26.9414463619208},"High":{"median":22.25463531789375,"n":42,"q1":15.123383636437374,"q3":28.2797108997062},"Control":{"median":16.127500667821252,"n":32,"q1":11.903285656060776,"q3":24.23874956057925},"AD (checked)":{"median":21.5860704254207,"n":23,"q1":14.8058870870184,"q3":27.84841148561805},"effect":0.25},"MTG":{"Not AD":{"median":3.24190533297385,"n":9,"q1":1.8452613804686,"q3":4.90033819512901},"Low":{"median":2.64487575823511,"n":12,"q1":1.6946352022072224,"q3":4.337841985902745},"Intermediate":{"median":3.67306203931672,"n":21,"q1":2.38389537592236,"q3":6.6015736480312},"High":{"median":6.564300160447975,"n":42,"q1":4.48162232446796,"q3":9.924303885397357},"Control":{"median":2.885443252191735,"n":32,"q1":1.847151522584405,"q3":6.26036355922231},"AD (checked)":{"median":7.76471172654196,"n":23,"q1":4.22503779018497,"q3":10.034845526453559},"effect":0.48097826086956524},"MEC":{"Not AD":{"median":13.6125957957974,"n":9,"q1":7.84472123812798,"q3":17.6778554823465},"Low":{"median":11.6422213193949,"n":12,"q1":8.43617130679538,"q3":17.940802311246152},"Intermediate":{"median":10.4529867831172,"n":20,"q1":7.1362099776928645,"q3":14.513995347245974},"High":{"median":15.93412636096625,"n":42,"q1":10.579540670678321,"q3":23.46593793371465},"Control":{"median":10.901511275565149,"n":32,"q1":8.175696081977296,"q3":15.11332594026415},"AD (checked)":{"median":19.5234627455505,"n":23,"q1":12.5634552300327,"q3":27.237216581787152},"effect":0.391304347826087},"STG":{"Not AD":{"median":16.950434,"n":9,"q1":9.162689,"q3":22.536489},"Low":{"median":12.76338,"n":12,"q1":9.35528575,"q3":20.76025125},"Intermediate":{"median":16.691982,"n":21,"q1":12.313451,"q3":25.729738},"High":{"median":18.194160500000002,"n":42,"q1":13.143992,"q3":25.0209385},"Control":{"median":14.9939435,"n":32,"q1":10.733961,"q3":21.935676},"AD (checked)":{"median":21.262823,"n":23,"q1":16.509093,"q3":27.2355375},"effect":0.4157608695652174},"DFC":{"Not AD":{"median":12.264461784454,"n":9,"q1":9.5748394264204,"q3":16.4830540012392},"Low":{"median":14.956114313967099,"n":12,"q1":12.169055932160225,"q3":17.241073804881673},"Intermediate":{"median":16.2749559246285,"n":21,"q1":10.2361511047938,"q3":22.4574326519632},"High":{"median":17.941289170572702,"n":42,"q1":12.201866257783701,"q3":24.97697050142565},"Control":{"median":13.27840536776605,"n":32,"q1":9.588321259330817,"q3":16.454294354311575},"AD (checked)":{"median":20.2457808198512,"n":23,"q1":14.3790622355287,"q3":27.44415192432325},"effect":0.46195652173913043},"V1C":{"Not AD":{"median":26.936689,"n":9,"q1":21.529402,"q3":29.57786},"Low":{"median":27.670557,"n":11,"q1":23.9834195,"q3":30.871084},"Intermediate":{"median":22.44482,"n":21,"q1":17.307417,"q3":27.204393},"High":{"median":25.5806895,"n":42,"q1":19.398152000000003,"q3":31.764135},"Control":{"median":28.095646,"n":32,"q1":21.9271645,"q3":31.977191249999997},"AD (checked)":{"median":22.361174,"n":23,"q1":19.265631,"q3":30.740327999999998},"effect":-0.20380434782608695},"ESOC":{"Not AD":{"median":29.003433,"n":9,"q1":21.530476,"q3":33.682079},"Low":{"median":25.791346,"n":11,"q1":20.0778915,"q3":33.319826},"Intermediate":{"median":20.777252,"n":21,"q1":17.524704,"q3":29.210331},"High":{"median":25.472313,"n":42,"q1":17.1049615,"q3":32.755848},"Control":{"median":26.96845399999995,"n":32,"q1":18.92293275,"q3":33.76681125},"AD (checked)":{"median":25.16736,"n":23,"q1":15.841970499999999,"q3":32.1247375},"effect":-0.14402173913043478}},"neun_cells_per_area":{"HIP":{"Not AD":{"median":0.0001938374853011,"n":9,"q1":0.0001637613544998,"q3":0.0001993295182116},"Low":{"median":0.00016400174787255,"n":12,"q1":0.00013157804554937501,"q3":0.0001884149307018},"Intermediate":{"median":0.000136795732037,"n":21,"q1":0.0001049499484235,"q3":0.0001691254288659},"High":{"median":0.00016941614307435,"n":42,"q1":8.957637743520268e-05,"q3":0.0002069354703859},"Control":{"median":0.0001746842482629,"n":32,"q1":0.000137385531973175,"q3":0.00019816019104305},"AD (checked)":{"median":0.0001531771381037,"n":23,"q1":8.218801094880455e-05,"q3":0.00021338749097449998},"effect":-0.15217391304347827},"MTG":{"Not AD":{"median":0.0003354286497035,"n":9,"q1":0.0002890031178661,"q3":0.0004131919560584},"Low":{"median":0.0003592597987448,"n":12,"q1":0.00028329443366780004,"q3":0.000430630209717875},"Intermediate":{"median":0.0003165370873802,"n":21,"q1":0.0002151869755394,"q3":0.0003817506989629},"High":{"median":0.0003130101045664,"n":42,"q1":0.0002257123630554,"q3":0.000397788461546475},"Control":{"median":0.00032486354629315,"n":32,"q1":0.000255888414432825,"q3":0.00041079215268530005},"AD (checked)":{"median":0.0003231429439774,"n":23,"q1":0.00022125027534670001,"q3":0.0003837374085424},"effect":-0.18206521739130435},"MEC":{"Not AD":{"median":0.000319327834312,"n":9,"q1":0.000297745220131,"q3":0.0003617032625065},"Low":{"median":0.00026103961917505,"n":12,"q1":0.000225753092824125,"q3":0.00033994705301494996},"Intermediate":{"median":0.0002572831449927,"n":20,"q1":0.00016567075202207502,"q3":0.000371070188376575},"High":{"median":0.0002300206500965,"n":42,"q1":0.00013646936049492502,"q3":0.0003210165445699},"Control":{"median":0.0002891878712645,"n":32,"q1":0.000251315777276425,"q3":0.000371070188376575},"AD (checked)":{"median":0.0002059382874142,"n":23,"q1":9.02460175935583e-05,"q3":0.000312749032507},"effect":-0.358695652173913},"STG":{"Not AD":{"median":0.000342395526017,"n":9,"q1":0.0003073172361517,"q3":0.0004407283320792},"Low":{"median":0.0003361987317812,"n":12,"q1":0.00030609860564165,"q3":0.0003986983793777},"Intermediate":{"median":0.0003028277191385,"n":21,"q1":0.0002612580418071,"q3":0.0003776249811246},"High":{"median":0.0003373265539789,"n":42,"q1":0.000270645257932325,"q3":0.000400199310931575},"Control":{"median":0.000340881746348,"n":32,"q1":0.000288603490813275,"q3":0.000424653220310725},"AD (checked)":{"median":0.0003584241175364,"n":23,"q1":0.00027230686804045,"q3":0.00042686410397545},"effect":-0.021739130434782608},"DFC":{"Not AD":{"median":0.0003528593322071,"n":9,"q1":0.0002960320886278,"q3":0.000363333044728},"Low":{"median":0.00030540261630999997,"n":12,"q1":0.00025474930827315,"q3":0.00034401880391565},"Intermediate":{"median":0.000295917716374,"n":21,"q1":0.0002221322776958,"q3":0.0003583690335497},"High":{"median":0.00029192143698224997,"n":42,"q1":0.000217514403443125,"q3":0.00036230488754295003},"Control":{"median":0.0003075220558329,"n":32,"q1":0.00027051685548492503,"q3":0.00036244273917355},"AD (checked)":{"median":0.0002940286044574,"n":23,"q1":0.0002190253965622,"q3":0.0003591880408058},"effect":-0.14673913043478262},"V1C":{"Not AD":{"median":0.0009309219069109,"n":9,"q1":0.000693021350109,"q3":0.0010111547234008},"Low":{"median":0.0007623386504002,"n":12,"q1":0.000350983527484975,"q3":0.00089462313527585},"Intermediate":{"median":0.0008604546946048,"n":21,"q1":0.0005192979111536,"q3":0.0010703264996419},"High":{"median":0.00080798518630665,"n":38,"q1":0.000380489146370525,"q3":0.0009906185123575999},"Control":{"median":0.000806412569676,"n":31,"q1":0.0005467664769930999,"q3":0.0009509423265347},"AD (checked)":{"median":0.00080798518630665,"n":22,"q1":0.000346141687712225,"q3":0.000980081563271225},"effect":-0.07331378299120235},"ESOC":{"Not AD":{"median":0.0006798142384143,"n":9,"q1":0.0005670625625969,"q3":0.0007861011777297},"Low":{"median":0.00048524423342475003,"n":12,"q1":0.00039269686427202504,"q3":0.000707373298490975},"Intermediate":{"median":0.0005731490488459,"n":21,"q1":0.0003834553449042,"q3":0.0008438514406608},"High":{"median":0.00055885248907875,"n":38,"q1":0.000421766011273675,"q3":0.0007176491100355},"Control":{"median":0.0005909547608977,"n":31,"q1":0.0004665380522063,"q3":0.00071229967504335},"AD (checked)":{"median":0.00053863663524125,"n":22,"q1":0.000420496475781675,"q3":0.000760066110217625},"effect":-0.07331378299120235}}};
  const STAGES = ['Not AD','Low','Intermediate','High'];
  const GROUPS = [...STAGES,'Control','AD (checked)'];
  const MARKERS = {
    abeta_area_pct:{label:'Aβ (6E10)',unit:'% positive area',scale:4},
    ptau_area_pct:{label:'pTau (AT8)',unit:'% positive area',scale:15},
    iba1_area_pct:{label:'IBA1',unit:'% positive area',scale:5},
    gfap_area_pct:{label:'GFAP',unit:'% positive area',scale:30},
    neun_cells_per_area:{label:'NeuN',unit:'positive cells / area (source unit)',scale:.001}
  };
  // Relative positions in the cropped and normalized illustration, not registered coordinates.
  const REGIONS = {
    HIP:{name:'Hippocampus',pos:[.30,-.31,.87],file:'hip-atlas.html'},
    MTG:{name:'Middle Temporal Gyrus',pos:[-.03,-.48,1.74],file:null},
    MEC:{name:'Medial Entorhinal Cortex',pos:[-.78,-.91,.90],file:null},
    STG:{name:'Superior Temporal Gyrus',pos:[-.19,.20,1.78],file:null},
    DFC:{name:'Dorsal Prefrontal Cortex (A9)',pos:[-1.56,1.05,1.27],file:null},
    V1C:{name:'Primary Visual Cortex',pos:[2.08,.02,.75],file:null},
    ESOC:{name:'Extrastriate Occipital Cortex',pos:[1.65,.72,1.25],file:null}
  };
  const codes = Object.keys(REGIONS);
  let marker='ptau_area_pct', mode='stage', stage=0, clinical='Control', region='HIP';
  let drawModel=()=>{}, pins={};
  const mix=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t));
  const rgb=a=>'rgb('+a.join(',')+')';
  const ct=[23,207,238],ad=[255,85,56],neutral=[104,116,128],missing=[93,108,122];
  function medColor(v) {
    if(v==null) return rgb(missing);
    const t=Math.max(0,Math.min(1,v/MARKERS[marker].scale));
    return rgb(t<.5?mix([36,156,181],[255,201,67],2*t):mix([255,201,67],ad,(t-.5)*2));
  }
  function effectColor(v) {
    return v==null?rgb(missing):rgb(mix(neutral,v>0?ad:ct,Math.pow(Math.min(1,Math.abs(v)),.72)));
  }
  function fmt(v,precision=3) {
    if(v==null||!Number.isFinite(v))return '—';
    if(v!==0&&Math.abs(v)<.001)return v.toExponential(2);
    return v.toLocaleString('en-US',{maximumFractionDigits:precision});
  }
  const signed=v=>v==null?'—':(v>0?'+':'')+fmt(v,3);
  const activeGroup=()=>mode==='stage'?STAGES[stage]:clinical;
  const value=code=>mode==='effect'?DATA[marker][code].effect:DATA[marker][code][activeGroup()].median;
  function select(code) {if(!REGIONS[code])return;region=code;update();}
  const rows={};
  for(const code of codes){
    const b=document.createElement('button');
    b.className='whole-row'; b.type='button';b.dataset.region=code;
    b.innerHTML='<span class="whole-code"></span><span class="whole-bar"><i></i></span><span class="whole-val"><span></span><small></small></span>';
    b.querySelector('.whole-code').textContent=code;
    b.onclick=()=>select(code);$('wholeRegionList').append(b);rows[code]=b;
    const pin=document.createElement('button');pin.type='button';pin.className='whole-pin';pin.hidden=true;
    pin.innerHTML='<span class="pin-dot" aria-hidden="true"></span><span class="pin-stem" aria-hidden="true"></span><span class="pin-tag"></span>';
    pin.querySelector('.pin-tag').textContent=code;pin.onclick=()=>select(code);
    $('wholePins').append(pin);pins[code]=pin;
  }
  function update(){
    $('wholeMarker').value=marker;
    for(const b of panel.querySelectorAll('[data-map-mode]'))b.setAttribute('aria-pressed',String(b.dataset.mapMode===mode));
    $('wholeStage').hidden=mode!=='stage';$('wholeClinical').hidden=mode!=='clinical';
    $('wholeSlider').value=String(stage);$('wholeSlider').setAttribute('aria-valuetext',STAGES[stage]);$('wholeStageName').textContent=STAGES[stage];
    for(const b of panel.querySelectorAll('[data-map-stage]'))b.setAttribute('aria-pressed',String(+b.dataset.mapStage===stage));
    for(const b of panel.querySelectorAll('[data-map-clinical]'))b.setAttribute('aria-pressed',String(b.dataset.mapClinical===clinical));
    const effect=mode==='effect', group=activeGroup(), unit=MARKERS[marker].unit,max=MARKERS[marker].scale;
    $('wholeModeNote').textContent=mode==='stage'?'ADNC는 사후 조직의 병리학적 분류이다. 각 단계의 독립적인 기증자 집단 중앙값을 비교하며, 개인의 시간적 진행을 재구성한 것이 아니다.':mode==='clinical'?'임상 분류에 따른 Control 또는 AD 집단의 중앙값이다. Control은 병리가 없는 집단을 의미하지 않는다. 두 군에 동일한 색상 범위를 적용한다.':'Rank-biserial r은 AD와 Control의 상대적인 분포 차이(−1~+1)이다. 양수는 AD에서 상대적으로 높은 방향이고, 통계적 유의성을 나타내지 않는다.';
    $('wholeLegendTitle').textContent=effect?'Rank-biserial effect size (r)':'Group median · '+MARKERS[marker].label;
    $('wholeUnit').textContent=effect?'−1 to +1':unit;
    $('wholeGradient').style.background=effect?'linear-gradient(90deg,#17cfee,#687480,#ff5538)':'linear-gradient(90deg,#249cb5,#ffc943,#ff5538)';
    $('wholeLegendMin').textContent=effect?'−1 · Control ↑':'0';
    $('wholeLegendMid').textContent=effect?'0':fmt(max/2,4);
    $('wholeLegendMax').textContent=effect?'+1 · AD ↑':fmt(max,4);
    for(const code of codes){
      const d=DATA[marker][code],v=value(code),c=effect?effectColor(v):medColor(v),b=rows[code],p=pins[code];
      const val=effect?signed(v):fmt(v,4);
      b.setAttribute('aria-pressed',String(code===region));p.setAttribute('aria-pressed',String(code===region));
      const count=effect?'n='+d.Control.n+'/'+d['AD (checked)'].n:'n='+d[group].n;
      const description=REGIONS[code].name+', '+val+', '+count;
      b.setAttribute('aria-label',description);p.setAttribute('aria-label',description);p.title=description;
      b.querySelector('.whole-val span').textContent=val;b.querySelector('.whole-val small').textContent=count;
      const bar=b.querySelector('.whole-bar i');
      bar.style.setProperty('--bar',c);p.style.setProperty('--pin',c);
      bar.style.left=effect?(v==null?'50%':(v<0?50+50*v:50)+'%'):'0%';
      bar.style.width=v==null?'0%':effect?Math.abs(v)*50+'%':Math.max(0,Math.min(100,v/max*100))+'%';
    }
    const d=DATA[marker][region],g=d[group],info=REGIONS[region];
    $('wholeRegionName').textContent=info.name+' ('+region+')';
    $('wholeSelectedValue').textContent=effect?'AD − Control: r = '+signed(d.effect):group+' · median '+fmt(g.median,4)+' '+unit+' | IQR '+fmt(g.q1,4)+'–'+fmt(g.q3,4)+' | n = '+g.n;
    $('wholeControlMed').textContent=fmt(d.Control.median,4);$('wholeAdMed').textContent=fmt(d['AD (checked)'].median,4);
    $('wholeControlN').textContent='n = '+d.Control.n+' · '+unit;
    $('wholeAdN').textContent='n = '+d['AD (checked)'].n+' · '+unit;
    $('wholeEffect').textContent='AD − Control · r = '+signed(d.effect)+(d.effect===null?' (insufficient data)':'');
    const link=$('wholeRegionLink');link.hidden=!info.file;$('wholeRegionPending').hidden=!!info.file;
    if(info.file){link.href=info.file;link.textContent='Open '+info.name+' Atlas →'}
    drawModel();
  }
  $('wholeMarker').addEventListener('change',e=>{marker=e.target.value;update()});
  $('wholeSlider').addEventListener('input',e=>{stage=+e.target.value;update()});
  panel.querySelectorAll('[data-map-mode]').forEach(b=>b.onclick=()=>{mode=b.dataset.mapMode;update()});
  panel.querySelectorAll('[data-map-stage]').forEach(b=>b.onclick=()=>{stage=+b.dataset.mapStage;update()});
  panel.querySelectorAll('[data-map-clinical]').forEach(b=>b.onclick=()=>{clinical=b.dataset.mapClinical;update()});
  update();
  // Same binary STL as the existing decorative brain; keep the geometry and trim the spinal extension.
  function makeGeometry(THREE, buffer){
    const dv=new DataView(buffer);
    if(dv.byteLength<84)throw new Error('Empty STL');
    const triangles=dv.getUint32(80,true);
    if(triangles<1||84+50*triangles!==dv.byteLength)throw new Error('Unexpected STL format');
    let minY=Infinity,maxY=-Infinity;
    for(let i=0;i<triangles;i++)for(let j=0;j<3;j++){
      const y=dv.getFloat32(84+i*50+12+j*12+8,true);minY=Math.min(minY,y);maxY=Math.max(maxY,y);
    }
    const cut=minY+.24*(maxY-minY), vertices=[],indices=[],unique=new Map();
    const add=v=>{
      const k=v.map(x=>Math.round(x*1000)).join(',');
      if(unique.has(k))return unique.get(k);
      const index=vertices.length/3;vertices.push(...v);unique.set(k,index);return index;
    };
    for(let i=0;i<triangles;i++){
      const p=[];
      for(let j=0;j<3;j++){
        const o=84+i*50+12+j*12;
        p.push([dv.getFloat32(o,true),dv.getFloat32(o+8,true),-dv.getFloat32(o+4,true)]);
      }
      const clipped=[];
      for(let j=0;j<3;j++){
        const a=p[j],b=p[(j+1)%3],insideA=a[1]>=cut,insideB=b[1]>=cut;
        if(insideA)clipped.push(a);
        if(insideA!==insideB){const t=(cut-a[1])/(b[1]-a[1]);clipped.push([a[0]+(b[0]-a[0])*t,cut,a[2]+(b[2]-a[2])*t]);}
      }
      for(let k=1;k<clipped.length-1;k++)indices.push(add(clipped[0]),add(clipped[k]),add(clipped[k+1]));
    }
    const g=new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
    g.setIndex(indices);g.center();g.computeBoundingBox();
    const size=g.boundingBox.getSize(new THREE.Vector3()),scale=5/Math.max(size.x,size.y,size.z);
    g.scale(scale,scale,scale);g.computeVertexNormals();return g;
  }
  let attempted=false;
  function loadThree(){
    if(window.THREE)return Promise.resolve(window.THREE);
    return new Promise((resolve,reject)=>{
      const s=document.createElement('script');s.src=new URL('atlas-three.js',document.baseURI).href;
      s.onload=()=>window.THREE?resolve(window.THREE):reject(new Error('Three.js unavailable'));
      s.onerror=()=>reject(new Error('Local library unavailable'));document.head.append(s);
    });
  }
  async function startModel(){
    if(attempted)return;attempted=true;
    const view=$('wholeView'),status=$('wholeModelStatus');
    let renderer;
    try{
      const THREE=await loadThree();
      const response=await fetch(new URL('brain.stl',document.baseURI));
      if(!response.ok)throw new Error('STL load failed');
      const geometry=makeGeometry(THREE,await response.arrayBuffer());
      const scene=new THREE.Scene(),camera=new THREE.OrthographicCamera(-4,4,3.5,-3.5,.1,100);
      renderer=new THREE.WebGLRenderer({alpha:true,antialias:true});
      renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
      renderer.setClearColor(0x000000,0);renderer.outputColorSpace=THREE.SRGBColorSpace;
      renderer.domElement.setAttribute('aria-label','Rotatable anatomical brain reference with seven approximate region markers');
      view.prepend(renderer.domElement);
      const shell=new THREE.Mesh(geometry,new THREE.MeshPhongMaterial({color:0x86c1d8,transparent:true,opacity:.37,depthWrite:false,side:THREE.FrontSide,shininess:26,specular:0x8bd4df}));
      scene.add(shell);
      const symbols={};
      const symbolGeometry=new THREE.SphereGeometry(.13,20,14);
      const haloGeometry=new THREE.SphereGeometry(.23,20,14);
      for(const code of codes){
        const spot=new THREE.Mesh(symbolGeometry,new THREE.MeshBasicMaterial({color:0x24aec0,depthTest:false,depthWrite:false}));
        spot.position.set(...REGIONS[code].pos);spot.renderOrder=3;scene.add(spot);
        const halo=new THREE.Mesh(haloGeometry,new THREE.MeshBasicMaterial({color:0x24aec0,transparent:true,opacity:.21,depthTest:false,depthWrite:false}));
        halo.position.copy(spot.position);halo.renderOrder=2;scene.add(halo);
        symbols[code]={spot,halo};
      }
      scene.add(new THREE.HemisphereLight(0xc7f0ff,0x142a42,1.15));
      for(const [color,intensity,pos] of [[0xe7fbff,2.0,[-6,7,9]],[0x42a9bd,1.15,[5,2,-7]]]){
        const light=new THREE.DirectionalLight(color,intensity);light.position.set(...pos);scene.add(light);
      }
      // Label markers use projected reference positions, not anatomical masks.
      let theta=-.23,phi=1.40,zoom=1;
      function layoutPins(w,h){
        // Resolve overlap along the vertical axis while retaining each point's projected x coordinate.
        const points=codes.map(code=>{
          const v=new THREE.Vector3(...REGIONS[code].pos).project(camera);
          return {code,x:(v.x*.5+.5)*w,y:(-.5*v.y+.5)*h,z:v.z};
        }).sort((a,b)=>a.y-b.y);
        const placed=[];
        for(const p of points){
          const pin=pins[p.code];
          if(p.z<-1||p.z>1||p.x<0||p.x>w||p.y<0||p.y>h){pin.hidden=true;continue;}
          // For close points keep a distinct readable label by using a short alternate vertical placement.
          const x=Math.max(4,Math.min(w-58,p.x-8));
          let y=Math.max(14,Math.min(h-48,p.y));
          for(let tries=0;tries<8;tries++){
            if(!placed.some(q=>Math.abs(q.x-x)<56&&Math.abs(q.y-y)<25))break;
            y+=25;if(y>h-48)y=Math.max(14,p.y-25*(tries+1));
          }
          const tag=pin.querySelector('.pin-tag'),stem=pin.querySelector('.pin-stem');
          const pointX=p.x-8,pointY=p.y,dx=x-pointX,dy=y-pointY;
          pin.style.left=pointX+'px';pin.style.top=pointY+'px';
          tag.style.transform='translate('+dx+'px,'+dy+'px)';
          const length=Math.hypot(dx+22,dy);
          stem.style.width=length+'px';stem.style.transform='rotate('+Math.atan2(dy,dx+22)+'rad)';
          pin.hidden=false;placed.push({x,y});
        }
      }
      function render(){
        const w=view.clientWidth,h=view.clientHeight;if(!w||!h)return;
        const aspect=w/h,half=3.38/Math.min(1,aspect)/zoom;
        camera.left=-half*aspect;camera.right=half*aspect;camera.top=half;camera.bottom=-half;
        camera.position.set(Math.sin(phi)*Math.sin(theta)*15,Math.cos(phi)*15,Math.sin(phi)*Math.cos(theta)*15);
        camera.lookAt(0,0,0);camera.updateProjectionMatrix();camera.updateMatrixWorld();
        for(const code of codes){
          const v=value(code),c=mode==='effect'?effectColor(v):medColor(v);
          symbols[code].spot.material.color.set(c);symbols[code].halo.material.color.set(c);
          symbols[code].halo.material.opacity=code===region?.34:.17;
        }
        renderer.render(scene,camera);layoutPins(w,h);
      }
      function resize(){if(view.clientWidth&&view.clientHeight){renderer.setSize(view.clientWidth,view.clientHeight,false);render()}}
      function reset(){theta=-.23;phi=1.40;zoom=1;render()}
      function setZoom(factor){zoom=Math.max(.75,Math.min(2.3,zoom*factor));render()}
      drawModel=render;
      new ResizeObserver(resize).observe(view);
      let previous=null,cv=renderer.domElement;
      cv.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button!==0)return;previous={x:e.clientX,y:e.clientY,id:e.pointerId};cv.setPointerCapture(e.pointerId)});
      cv.addEventListener('pointermove',e=>{if(!previous||previous.id!==e.pointerId)return;theta-=(e.clientX-previous.x)*.008;phi=Math.max(.12,Math.min(Math.PI-.12,phi+(e.clientY-previous.y)*.008));previous.x=e.clientX;previous.y=e.clientY;render()});
      const end=e=>{if(previous?.id===e.pointerId)previous=null;};
      cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);cv.addEventListener('lostpointercapture',end);
      $('wholeReset').disabled=false;$('wholeZoomIn').disabled=false;$('wholeZoomOut').disabled=false;
      $('wholeReset').onclick=reset;$('wholeZoomIn').onclick=()=>setZoom(1.18);$('wholeZoomOut').onclick=()=>setZoom(1/1.18);
      status.hidden=true;resize();update();
    }catch(e){
      console.error('Integrated reference model:',e);
      if(renderer){renderer.domElement.remove();renderer.dispose()}
      status.hidden=false;status.textContent='3D 모델을 표시할 수 없습니다. 오른쪽 영역 목록과 측정값은 계속 사용할 수 있습니다. Live Server 또는 배포된 웹사이트에서 다시 시도해 주세요.';
    }
  }
  if('IntersectionObserver'in window){
    const observer=new IntersectionObserver(entries=>{if(entries.some(x=>x.isIntersecting)){observer.disconnect();startModel()}},{rootMargin:'250px'});
    observer.observe(panel);
  }else startModel();

  // The workbook is published separately only once data-provider conditions are satisfied.
  const dl=$('masterDownload'),dlStatus=$('masterDownloadStatus');
  if(dl&&dlStatus&&location.protocol.startsWith('http')){
    fetch(new URL(dl.getAttribute('href'),document.baseURI),{method:'HEAD'}).then(r=>{
      const ct=r.headers.get('content-type')||'';
      if(r.ok&&!ct.includes('text/html')){dl.hidden=false;dlStatus.hidden=true;}
      else dlStatus.textContent='Dataset download not yet available';
    }).catch(()=>{dlStatus.textContent='Dataset download not yet available'});
  }
  // Active navigation preserves existing anchor URLs.
  const navLinks=[...document.querySelectorAll('.site-header nav a[href^="#"]')];
  function updateNav(){
    const height=(document.querySelector('.site-header')?.getBoundingClientRect().height||0)+36;
    let selected=navLinks[0];
    for(const link of navLinks){const sec=document.getElementById(link.hash.slice(1));if(sec&&sec.getBoundingClientRect().top<=height)selected=link}
    navLinks.forEach(l=>{l.classList.toggle('is-active',l===selected);if(l===selected)l.setAttribute('aria-current','location');else l.removeAttribute('aria-current')})
  }
  let navQueued=false;window.addEventListener('scroll',()=>{if(!navQueued){navQueued=true;requestAnimationFrame(()=>{navQueued=false;updateNav()})}},{passive:true});window.addEventListener('resize',updateNav);updateNav();
})();
