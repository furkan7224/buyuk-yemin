#!/usr/bin/env python3
"""App Store Connect API ile sürüm hazırlama ve incelemeye gönderme.
Kullanım: asc_release.py prepare|submit|status
Ortam: APP_STORE_KEY_ID, APP_STORE_ISSUER_ID, APP_STORE_KEY_PATH, VERSION, APP_ID
"""
import json
import os, time, sys, time, json, hashlib
import jwt, requests

APP_ID = os.environ.get('APP_ID', '6830630846')
VERSION = os.environ.get('VERSION', '1.1.23')
MARKETING_URL = os.environ.get('MARKETING_URL', 'https://furkan7224.github.io')
PRIVACY_URL = os.environ.get('PRIVACY_URL', 'https://gulerstudio.dev/gizlilik.html')
BASE = 'https://api.appstoreconnect.apple.com'
MODE = sys.argv[1] if len(sys.argv) > 1 else 'status'

WHATS_NEW = {
    'tr': ("İki yeni hikâye ve harekâtta telsiz\n"
           "• Yeni hikâye: Sınır Ötesi. Sınır kasabasına roket yağdı; komando taburuyla sınırı geç, dağdaki mağarada tutulan esiri kurtar.\n"
           "• Yeni hikâye: Son Hücre. Bayram sabahına üç gün var; şehirdeki terör hücresini bul ve saldırıyı önle.\n"
           "• Hikâye Paketi'ni daha önce alanlar için iki hikâye de ücretsiz açık.\n"
           "• Telsiz: taktik kumandada ve 3D çatışmada birliğine telsizden emir ver. Moral konuşması, baskı ateşi, yandan dolaşma, sıhhiye, havan desteği ve teslim çağrısı.\n"
           "• Rütbe yükseldikçe olaylar değişiyor: general ve devlet zirvesinde artık koğuş olayları yok; kurmay heyeti, kabine krizleri, zirveler ve yeni kararlar var.\n"
           "• Deniz Kuvvetleri harekâtları artık kıyı şehirlerinde geçiyor. Harekâtlar daha az tekrar ediyor.\n"
           "• Hata düzeltmeleri ve iyileştirmeler."),
    'en-US': ("Two new stories and radio orders\n"
              "• New story: Across the Border. Rockets hit a border town; cross the border with your commando battalion and rescue the hostage held in a mountain cave.\n"
              "• New story: The Last Cell. Three days to the holiday morning; find the terror cell in the city and stop the attack.\n"
              "• Free for everyone who already owns the Story Pack.\n"
              "• Radio: give your units orders by radio in tactical command and 3D battles. Morale speech, suppressive fire, flanking, medic, mortar support and calls to surrender.\n"
              "• Events now change with your rank: no more barracks events as a general or head of state; staff, cabinet crises, summits and new decisions instead.\n"
              "• Navy operations now take place in coastal cities. Operations repeat less often.\n"
              "• Bug fixes and improvements."),
}

# Mağaza adı (uygulama bilgisi düzeyinde; yeni sürümle birlikte incelemeye girer)
APP_NAMES = {'tr': 'Büyük Yemin: Asker Simülatörü', 'en-US': 'Grand Oath: Soldier Simulator'}
IAP_TEXT = {
    'altin_kucuk': {'ref': '50.000 TL Oyun Parasi',
                    'tr': ('50.000 ₺ Oyun Parası', 'Kariyerinde harcamak için 50.000 ₺ oyun parası'),
                    'en-US': ('50,000 ₺ In-Game Cash', '50,000 ₺ of in-game cash for your career')},
    'altin_buyuk': {'ref': '150.000 TL Oyun Parasi',
                    'tr': ('150.000 ₺ Oyun Parası', 'Kariyerinde harcamak için 150.000 ₺ oyun parası'),
                    'en-US': ('150,000 ₺ In-Game Cash', '150,000 ₺ of in-game cash for your career')},
}
IAP_NOTE = ('Open the app > main menu > "Mağaza ve Premium" (Store and Premium), or tap the crown icon in the top bar during a career. '
            'Cash packs are consumable and add in-game currency (₺) to the active career; it is spent on homes, cars and items in the '
            '"Oyun parasıyla al" (Buy with cash) tab. If no career is active, the cash is held and added when a career starts.')
SHOT = os.environ.get('IAP_SHOT', 'magaza-paketi/iap/oyun-parasi.png')


def token():
    key = open(os.environ['APP_STORE_KEY_PATH']).read()
    now = int(time.time())
    return jwt.encode({'iss': os.environ['APP_STORE_ISSUER_ID'], 'iat': now, 'exp': now + 1100, 'aud': 'appstoreconnect-v1'},
                      key, algorithm='ES256', headers={'kid': os.environ['APP_STORE_KEY_ID'], 'typ': 'JWT'})


S = requests.Session()


def call(method, path, body=None, ok=(200, 201, 204)):
    url = path if path.startswith('http') else BASE + path
    r = S.request(method, url, json=body, headers={'Authorization': 'Bearer ' + token(), 'Content-Type': 'application/json'})
    if r.status_code not in ok:
        print('HATA', method, path, r.status_code, r.text[:1500])
        raise SystemExit(1)
    return r.json() if r.text else {}


def log(*a):
    print('•', *a, flush=True)


def find_build():
    r = call('GET', f'/v1/builds?filter[app]={APP_ID}&filter[preReleaseVersion.version]={VERSION}&sort=-uploadedDate&limit=5')
    bs = [b for b in r['data'] if b['attributes']['processingState'] == 'VALID']
    if not bs:
        log('Geçerli yapı yok:', [(b['attributes']['version'], b['attributes']['processingState']) for b in r['data']])
        raise SystemExit(1)
    b = bs[0]
    log('Yapı', VERSION, '(', b['attributes']['version'], ')', b['id'])
    if b['attributes'].get('usesNonExemptEncryption') is None:
        call('PATCH', f"/v1/builds/{b['id']}", {'data': {'type': 'builds', 'id': b['id'], 'attributes': {'usesNonExemptEncryption': False}}})
        log('Şifreleme beyanı: yok (muaf)')
    return b


def find_or_create_version():
    r = call('GET', f'/v1/apps/{APP_ID}/appStoreVersions?filter[platform]=IOS&limit=10')
    for v in r['data']:
        if v['attributes']['versionString'] == VERSION:
            log('Sürüm mevcut', VERSION, v['attributes']['appStoreState'])
            return v
    for v in r['data']:
        st = v['attributes']['appStoreState']
        if st in ('PREPARE_FOR_SUBMISSION', 'DEVELOPER_REJECTED', 'REJECTED', 'METADATA_REJECTED'):
            log('Düzenlenebilir sürüm', v['attributes']['versionString'], st, '->', VERSION)
            return call('PATCH', f"/v1/appStoreVersions/{v['id']}", {'data': {'type': 'appStoreVersions', 'id': v['id'], 'attributes': {'versionString': VERSION}}})['data']
    v = call('POST', '/v1/appStoreVersions', {'data': {'type': 'appStoreVersions', 'attributes': {'platform': 'IOS', 'versionString': VERSION, 'releaseType': 'MANUAL'},
                                                        'relationships': {'app': {'data': {'type': 'apps', 'id': APP_ID}}}}})['data']
    log('Sürüm oluşturuldu', VERSION)
    return v


def prepare():
    b = find_build()
    v = find_or_create_version()
    vid = v['id']
    call('PATCH', f'/v1/appStoreVersions/{vid}', {'data': {'type': 'appStoreVersions', 'id': vid, 'attributes': {'releaseType': os.environ.get('RELEASE_TYPE', 'MANUAL')}}})
    log('Yayın türü:', os.environ.get('RELEASE_TYPE', 'MANUAL'))
    call('PATCH', f'/v1/appStoreVersions/{vid}/relationships/build', {'data': {'type': 'builds', 'id': b['id']}})
    log('Yapı sürüme bağlandı')
    locs = call('GET', f'/v1/appStoreVersions/{vid}/appStoreVersionLocalizations')['data']
    for l in locs:
        loc = l['attributes']['locale']
        attrs = {'marketingUrl': MARKETING_URL}
        if loc in WHATS_NEW:
            attrs['whatsNew'] = WHATS_NEW[loc]
        call('PATCH', f"/v1/appStoreVersionLocalizations/{l['id']}", {'data': {'type': 'appStoreVersionLocalizations', 'id': l['id'], 'attributes': attrs}})
        log('Metinler güncellendi:', loc)
    # gizlilik politikası adresi (uygulama bilgisi düzeyinde, düzenlenebilir appInfo üzerinden)
    try:
        for ai in call('GET', f'/v1/apps/{APP_ID}/appInfos')['data']:
            if ai['attributes'].get('appStoreState') in ('READY_FOR_SALE', 'READY_FOR_DISTRIBUTION') or ai['attributes'].get('state') in ('READY_FOR_SALE', 'READY_FOR_DISTRIBUTION', 'ACCEPTED', 'REPLACED_WITH_NEW_INFO'):
                continue
            for al in call('GET', f"/v1/appInfos/{ai['id']}/appInfoLocalizations")['data']:
                at = {'privacyPolicyUrl': PRIVACY_URL}
                lc = al['attributes'].get('locale')
                if lc in APP_NAMES and al['attributes'].get('name') != APP_NAMES[lc]:
                    at['name'] = APP_NAMES[lc]
                call('PATCH', f"/v1/appInfoLocalizations/{al['id']}", {'data': {'type': 'appInfoLocalizations', 'id': al['id'], 'attributes': at}})
                log('Uygulama bilgisi:', lc, at.get('name', al['attributes'].get('name')), PRIVACY_URL)
    except SystemExit as e:
        log('Gizlilik adresi güncellenemedi (devam):', e)
    except Exception as e:
        log('Gizlilik adresi güncellenemedi (devam):', e)
    # satın alma ürünleri (yalnızca metinleri değişince: IAP_SYNC=1)
    iaps = call('GET', f'/v1/apps/{APP_ID}/inAppPurchasesV2?limit=50')['data'] if os.environ.get('IAP_SYNC') == '1' else []
    for p in iaps:
        pid = p['attributes']['productId'].split('.')[-1]
        if pid not in IAP_TEXT:
            continue
        t = IAP_TEXT[pid]
        call('PATCH', f"/v2/inAppPurchases/{p['id']}", {'data': {'type': 'inAppPurchases', 'id': p['id'], 'attributes': {'name': t['ref'], 'reviewNote': IAP_NOTE}}})
        def locs():
            return call('GET', f"/v2/inAppPurchases/{p['id']}/inAppPurchaseLocalizations?limit=20")['data']
        ls = locs()
        if not any(x['attributes'].get('state') != 'APPROVED' for x in ls):
            loc0 = 'en-US'; nm, ds = t[loc0]
            call('POST', '/v1/inAppPurchaseLocalizations', {'data': {'type': 'inAppPurchaseLocalizations', 'attributes': {'locale': loc0, 'name': nm, 'description': ds},
                  'relationships': {'inAppPurchaseV2': {'data': {'type': 'inAppPurchases', 'id': p['id']}}}}}, ok=(200, 201, 409))
            ls = locs()
        for l in ls:
            loc = l['attributes']['locale']
            if loc not in t or l['attributes'].get('state') == 'APPROVED':
                continue
            nm, ds = t[loc]
            if l['attributes'].get('name') == nm and l['attributes'].get('description') == ds:
                continue
            call('PATCH', f"/v1/inAppPurchaseLocalizations/{l['id']}", {'data': {'type': 'inAppPurchaseLocalizations', 'id': l['id'], 'attributes': {'name': nm, 'description': ds}}})
        log('Metinler', pid, [(x['attributes']['locale'], x['attributes'].get('state'), x['attributes'].get('name')) for x in locs()])
        upload_shot(p['id'])
        log('Ürün güncellendi:', pid, '->', t['tr'][0], '| durum', p['attributes']['state'])


def upload_shot(iap_id):
    data = open(SHOT, 'rb').read()
    old = call('GET', f'/v2/inAppPurchases/{iap_id}/appStoreReviewScreenshot', ok=(200, 404))
    if old.get('data'):
        call('DELETE', f"/v1/inAppPurchaseAppStoreReviewScreenshots/{old['data']['id']}")
    r = call('POST', '/v1/inAppPurchaseAppStoreReviewScreenshots', {'data': {'type': 'inAppPurchaseAppStoreReviewScreenshots',
          'attributes': {'fileName': os.path.basename(SHOT), 'fileSize': len(data)},
          'relationships': {'inAppPurchaseV2': {'data': {'type': 'inAppPurchases', 'id': iap_id}}}}})['data']
    for op in r['attributes']['uploadOperations']:
        chunk = data[op['offset']:op['offset'] + op['length']]
        hdr = {h['name']: h['value'] for h in op['requestHeaders']}
        q = requests.request(op['method'], op['url'], data=chunk, headers=hdr)
        if q.status_code >= 300:
            print('Yükleme hatası', q.status_code, q.text[:300]); raise SystemExit(1)
    call('PATCH', f"/v1/inAppPurchaseAppStoreReviewScreenshots/{r['id']}", {'data': {'type': 'inAppPurchaseAppStoreReviewScreenshots', 'id': r['id'],
          'attributes': {'uploaded': True, 'sourceFileChecksum': hashlib.md5(data).hexdigest()}}})


def status():
    r = call('GET', f'/v1/apps/{APP_ID}/appStoreVersions?filter[platform]=IOS&limit=5')
    for v in r['data']:
        log('Sürüm', v['attributes']['versionString'], v['attributes']['appStoreState'], v['attributes'].get('releaseType'))
    iaps = call('GET', f'/v1/apps/{APP_ID}/inAppPurchasesV2?limit=50')['data']
    for p in iaps:
        log('Ürün', p['attributes']['productId'].split('.')[-1], p['attributes']['name'], p['attributes']['state'])
    subs = call('GET', f'/v1/reviewSubmissions?filter[app]={APP_ID}&limit=5')['data']
    for s in subs:
        log('İnceleme kaydı', s['id'], s['attributes'].get('state'), s['attributes'].get('submittedDate'))


def submit():
    prepare()
    v = find_or_create_version()
    # açık taslak inceleme kaydı varsa onu kullan
    subs = call('GET', f'/v1/reviewSubmissions?filter[app]={APP_ID}&filter[platform]=IOS&filter[state]=READY_FOR_REVIEW&limit=5')['data']
    if subs:
        sid = subs[0]['id']; log('Taslak inceleme kaydı kullanılıyor', sid)
    else:
        sid = call('POST', '/v1/reviewSubmissions', {'data': {'type': 'reviewSubmissions', 'attributes': {'platform': 'IOS'},
                    'relationships': {'app': {'data': {'type': 'apps', 'id': APP_ID}}}}})['data']['id']
        log('İnceleme kaydı oluşturuldu', sid)
    items = call('GET', f'/v1/reviewSubmissions/{sid}/items')['data']
    have_v = any(i.get('relationships', {}).get('appStoreVersion', {}).get('data') for i in items)
    if not have_v:
        call('POST', '/v1/reviewSubmissionItems', {'data': {'type': 'reviewSubmissionItems',
              'relationships': {'reviewSubmission': {'data': {'type': 'reviewSubmissions', 'id': sid}},
                                'appStoreVersion': {'data': {'type': 'appStoreVersions', 'id': v['id']}}}}})
        log('Sürüm inceleme kaydına eklendi')
    # değişen satın alma ürünleri: onaylı ürün metni değiştiyse ayrıca gönderilir (IAP_SYNC=1)
    iaps = call('GET', f'/v1/apps/{APP_ID}/inAppPurchasesV2?limit=50')['data'] if os.environ.get('IAP_SYNC') == '1' else []
    for p in iaps:
        pid = p['attributes']['productId'].split('.')[-1]
        if pid in IAP_TEXT:
            r = S.request('POST', BASE + '/v1/inAppPurchaseSubmissions', json={'data': {'type': 'inAppPurchaseSubmissions',
                  'relationships': {'inAppPurchaseV2': {'data': {'type': 'inAppPurchases', 'id': p['id']}}}}}, headers={'Authorization': 'Bearer ' + token(), 'Content-Type': 'application/json'})
            log('Ürün gönderimi:', pid, r.status_code, r.text[:300].replace(chr(10), ' '))
    # yeni ürünler (ilk kez) sürümle birlikte gönderilir (IAP_SUBMIT=1)
    if os.environ.get('IAP_SUBMIT') == '1':
        for p in call('GET', f'/v1/apps/{APP_ID}/inAppPurchasesV2?limit=50')['data']:
            pid = p['attributes']['productId'].split('.')[-1]
            if pid in NEW_IAP and p['attributes'].get('state') == 'READY_TO_SUBMIT':
                r = S.request('POST', BASE + '/v1/inAppPurchaseSubmissions', json={'data': {'type': 'inAppPurchaseSubmissions',
                      'relationships': {'inAppPurchaseV2': {'data': {'type': 'inAppPurchases', 'id': p['id']}}}}}, headers={'Authorization': 'Bearer ' + token(), 'Content-Type': 'application/json'})
                log('Yeni ürün gönderimi:', pid, r.status_code, r.text[:300].replace(chr(10), ' '))
    call('PATCH', f'/v1/reviewSubmissions/{sid}', {'data': {'type': 'reviewSubmissions', 'id': sid, 'attributes': {'submitted': True}}})
    log('GÖNDERİLDİ: sürüm', VERSION, 'Apple incelemesine gitti')
    status()


def withdraw():
    """Bekleyen incelemeyi geri çeker (sürüm silinmez, yayındaki sürüm etkilenmez)."""
    subs = call('GET', f'/v1/reviewSubmissions?filter[app]={APP_ID}&filter[platform]=IOS&limit=10')['data']
    act = [x for x in subs if x['attributes'].get('state') in ('WAITING_FOR_REVIEW', 'IN_REVIEW', 'UNRESOLVED_ISSUES')]
    for x in act:
        call('PATCH', f"/v1/reviewSubmissions/{x['id']}", {'data': {'type': 'reviewSubmissions', 'id': x['id'], 'attributes': {'canceled': True}}})
        log('İnceleme geri çekiliyor', x['id'], x['attributes'].get('state'))
    for _ in range(40):
        subs = call('GET', f'/v1/reviewSubmissions?filter[app]={APP_ID}&filter[platform]=IOS&limit=10')['data']
        if not any(x['attributes'].get('state') in ('WAITING_FOR_REVIEW', 'IN_REVIEW', 'CANCELING') for x in subs):
            break
        time.sleep(15)
    log('Geri çekme tamam')
    status()


def resubmit():
    """Yeni yapı işlenince: eski incelemeyi geri çek, yeni yapıyı bağla, tekrar gönder."""
    r = call('GET', f'/v1/apps/{APP_ID}/appStoreVersions?filter[platform]=IOS&filter[versionString]={VERSION}&limit=1')['data']
    cur = None
    if r:
        bb = call('GET', f"/v1/appStoreVersions/{r[0]['id']}/build")['data']
        cur = int(bb['attributes']['version']) if bb else None
    log('Şu an bağlı yapı:', cur)
    q0 = call('GET', f'/v1/builds?filter[app]={APP_ID}&filter[preReleaseVersion.version]={VERSION}&sort=-uploadedDate&limit=10')['data']
    hi = max([int(b['attributes']['version']) for b in q0] or [0])
    cur = max(cur or 0, hi)
    log('Bundan yeni yapı beklenecek:', cur)
    for _ in range(170):
        q = call('GET', f'/v1/builds?filter[app]={APP_ID}&filter[preReleaseVersion.version]={VERSION}&sort=-uploadedDate&limit=5')['data']
        ok = [b for b in q if b['attributes']['processingState'] == 'VALID' and (cur is None or int(b['attributes']['version']) > cur)]
        if ok:
            log('Yeni yapı hazır:', ok[0]['attributes']['version']); break
        log('Yeni yapı bekleniyor...', [(b['attributes']['version'], b['attributes']['processingState']) for b in q])
        time.sleep(30)
    else:
        raise SystemExit('Yeni yapı gelmedi')
    withdraw()
    submit()


def release():
    """Onaylanmış (PENDING_DEVELOPER_RELEASE) sürümü yayınlar."""
    r = call('GET', f'/v1/apps/{APP_ID}/appStoreVersions?filter[platform]=IOS&filter[versionString]={VERSION}&limit=1')['data']
    if not r: raise SystemExit('Sürüm yok')
    v = r[0]; st = v['attributes'].get('appStoreState')
    log('Sürüm durumu:', st)
    if st != 'PENDING_DEVELOPER_RELEASE': raise SystemExit('Yayına hazır değil: ' + str(st))
    call('POST', '/v1/appStoreVersionReleaseRequests', {'data': {'type': 'appStoreVersionReleaseRequests', 'relationships': {'appStoreVersion': {'data': {'type': 'appStoreVersions', 'id': v['id']}}}}})
    log('YAYINLANDI: yayın isteği gönderildi')
    time.sleep(10); status()


def ship():
    """Yeni yapı işlenene kadar bekle, sürümü hazırla ve incelemeye gönder."""
    for _ in range(170):
        r = call('GET', f'/v1/builds?filter[app]={APP_ID}&filter[preReleaseVersion.version]={VERSION}&sort=-uploadedDate&limit=5')['data']
        mb = int(os.environ.get('MIN_BUILD', '0') or 0)
        if any(b['attributes']['processingState'] == 'VALID' and int(b['attributes']['version']) >= mb for b in r) and not any(int(b['attributes']['version']) >= mb and b['attributes']['processingState'] == 'PROCESSING' for b in r):
            break
        log('Yapı bekleniyor...', [(b['attributes']['version'], b['attributes']['processingState']) for b in r])
        time.sleep(30)
    else:
        raise SystemExit('Yapı gelmedi')
    prepare()
    submit()


def swap():
    """İncelemedeki eski sürümü geri çek, aynı kaydı VERSION'a çevirip yeni yapıyla gönder."""
    withdraw()
    ship()


NEW_IAP = {
    'elit_tim': {'ref': 'Elit Tim Paketi', 'type': 'NON_CONSUMABLE', 'price': '59.99', 'shot': 'magaza-paketi/iap/elit-ozel.png',
              'note': ('Elite Squad Pack (one-time, non-consumable). Sold in the Store ("Mağaza" from the crown icon in the top bar), above "Terfi Emri". '
                       'In the 3D combat mode it adds 2 more allied soldiers, makes the squad more accurate and durable, and a medic heals the player during combat. '
                       'Restorable with "Satın alımları geri yükle".'),
              'loc': {'tr': ('Elit Tim Paketi', '3D savaşta +2 asker, güçlü tim ve sıhhiyeci'), 'en-US': ('Elite Squad Pack', '+2 soldiers, stronger squad and a medic in 3D combat'),
                      'ja': ('精鋭部隊パック', '3D戦闘で兵士+2、強化部隊と衛生兵'), 'es-ES': ('Escuadrón de Élite', '+2 soldados, escuadrón más fuerte y médico en 3D'),
                      'fr-FR': ('Escouade d\'élite', '+2 soldats, escouade renforcée et infirmier en 3D'), 'de-DE': ('Elite-Trupp', '+2 Soldaten, stärkerer Trupp und Sanitäter in 3D')}},
    'ozel_harekat': {'ref': 'Ozel Harekat Paketi', 'type': 'NON_CONSUMABLE', 'price': '79.99', 'shot': 'magaza-paketi/iap/ozel.png',
              'note': ('Special Ops Pack (one-time, non-consumable). Unlocks 10 hands-on 3D missions on the "Özel Harekât" screen, opened from the "Özel Harekât" card on the '
                       'Headquarters screen or from the Store. Each mission gives an in-game cash, experience and trust reward once per day. Restorable with "Satın alımları geri yükle".'),
              'loc': {'tr': ('Özel Harekât Paketi', 'Elle oynanan 10 yeni 3D görev, günlük ödüllü'), 'en-US': ('Special Ops Pack', '10 new hands-on 3D missions with daily rewards'),
                      'ja': ('特殊作戦パック', '新しい3Dミッション10個、毎日報酬'), 'es-ES': ('Operaciones Especiales', '10 misiones 3D nuevas con premio diario'),
                      'fr-FR': ('Opérations spéciales', '10 nouvelles missions 3D, récompense quotidienne'), 'de-DE': ('Spezialeinsätze', '10 neue 3D-Missionen mit Tagesbelohnung')}},
    'komutan': {'ref': 'Komutan Paketi', 'type': 'NON_CONSUMABLE', 'price': '449.99', 'shot': 'magaza-paketi/iap/komutan.png',
              'note': ('Commander Pack (one-time, non-consumable). Shown in the Store directly below the Premium card. It unlocks Premium, the Story Pack, the Elite Squad Pack '
                       'and the Special Ops Pack, and adds 300,000 in-game cash once. Restorable with "Satın alımları geri yükle" (the cash is not granted again on restore).'),
              'loc': {'tr': ('Komutan Paketi', 'Premium, Hikâye, Elit Tim, Özel Harekât ve 300.000 ₺'), 'en-US': ('Commander Pack', 'Premium, Stories, Elite Squad, Special Ops and ₺300,000'),
                      'ja': ('司令官パック', 'プレミアム、物語、精鋭部隊、特殊作戦、300,000₺'), 'es-ES': ('Paquete Comandante', 'Premium, Historias, Élite, Op. Especiales y 300.000 ₺'),
                      'fr-FR': ('Pack Commandant', 'Premium, Histoires, Élite, Op. spéciales et 300 000 ₺'), 'de-DE': ('Kommandanten-Paket', 'Premium, Storys, Elite, Spezialeinsätze, 300.000 ₺')}},
    'para_400': {'ref': '400.000 TL Oyun Parasi', 'type': 'CONSUMABLE', 'price': '199.99', 'shot': 'magaza-paketi/iap/para-buyuk.png',
              'note': ('Consumable in-game cash pack: 400,000 ₺ added to the active career. Sold in the Store under "Oyun parası paketleri".'),
              'loc': {'tr': ('400.000 ₺ Oyun Parası', 'Kariyerine 400.000 ₺ oyun parası'), 'en-US': ('₺400,000 Game Cash', '₺400,000 in-game cash for your career'),
                      'ja': ('ゲーム内マネー400,000₺', 'キャリアに400,000₺'), 'es-ES': ('400.000 ₺ de juego', '400.000 ₺ de dinero del juego'),
                      'fr-FR': ('400 000 ₺ de jeu', '400 000 ₺ d\'argent du jeu'), 'de-DE': ('400.000 ₺ Spielgeld', '400.000 ₺ Spielgeld für deine Karriere')}},
    'para_1m': {'ref': '1.000.000 TL Oyun Parasi', 'type': 'CONSUMABLE', 'price': '399.99', 'shot': 'magaza-paketi/iap/para-buyuk.png',
              'note': ('Consumable in-game cash pack: 1,000,000 ₺ added to the active career. Sold in the Store under "Oyun parası paketleri".'),
              'loc': {'tr': ('1.000.000 ₺ Oyun Parası', 'Kariyerine 1.000.000 ₺ oyun parası'), 'en-US': ('₺1,000,000 Game Cash', '₺1,000,000 in-game cash for your career'),
                      'ja': ('ゲーム内マネー1,000,000₺', 'キャリアに1,000,000₺'), 'es-ES': ('1.000.000 ₺ de juego', '1.000.000 ₺ de dinero del juego'),
                      'fr-FR': ('1 000 000 ₺ de jeu', '1 000 000 ₺ d\'argent du jeu'), 'de-DE': ('1.000.000 ₺ Spielgeld', '1.000.000 ₺ Spielgeld für deine Karriere')}},
    'premium_ind': {'ref': 'Premium Yeni Asker Indirimi', 'type': 'NON_CONSUMABLE', 'price': '239.99',
              'note': ('New-recruit price of Premium (one-time, non-consumable, 20% below the regular Premium product). In version 1.1.18 it is offered to all players '
                       'during the New Year sale (until January 1) in a "YILBAŞI İNDİRİMİ" card at the top of the Store ("Mağaza" from the crown icon in the top bar) and on the Headquarters screen, '
                       'with a visible countdown. It unlocks exactly the same features as the regular Premium product and can be restored with "Satın alımları geri yükle".'),
              'shot': 'magaza-paketi/iap/indirim.png',
              'loc': {'tr': ('Premium · Yeni Asker', 'Premium, ilk 48 saate özel %20 indirimli'),
                      'en-US': ('Premium · New Recruit', 'Premium at 20% off for your first 48 hours'),
                      'ja': ('プレミアム・新兵価格', '最初の48時間限定で20%オフのプレミアム'),
                      'es-ES': ('Premium · Recluta', 'Premium con 20% de descuento las primeras 48 h'),
                      'fr-FR': ('Premium · Recrue', 'Premium à -20 % pendant tes 48 premières heures'),
                      'de-DE': ('Premium · Rekrut', 'Premium 20 % günstiger in den ersten 48 Std.')}},
    'hikaye_ind': {'ref': 'Hikaye Paketi Yeni Asker Indirimi', 'type': 'NON_CONSUMABLE', 'price': '159.99',
              'note': ('New-recruit price of the Story Pack (one-time, non-consumable, 20% below the regular Story Pack product). It is offered only during the first 48 hours '
                       'after install, in a "YENİ ASKER İNDİRİMİ" card at the top of the Store and on the Headquarters screen, with a visible countdown. '
                       'It unlocks exactly the same four stories as the regular Story Pack and can be restored with "Satın alımları geri yükle".'),
              'shot': 'magaza-paketi/iap/indirim.png',
              'loc': {'tr': ('Hikâye Paketi · Yeni Asker', 'Dört hikâye, ilk 48 saate özel %20 indirimli'),
                      'en-US': ('Story Pack · New Recruit', 'All four stories at 20% off for 48 hours'),
                      'ja': ('ストーリーパック・新兵価格', '4つの物語が最初の48時間20%オフ'),
                      'es-ES': ('Paquete Historias · Recluta', 'Las cuatro historias con 20% de descuento 48 h'),
                      'fr-FR': ('Pack Histoires · Recrue', 'Les quatre histoires à -20 % pendant 48 h'),
                      'de-DE': ('Story-Paket · Rekrut', 'Alle vier Geschichten 20 % günstiger für 48 Std.')}},
    'acemi': {'ref': 'Acemi Paketi', 'type': 'NON_CONSUMABLE', 'price': '99.99',
              'note': ('Recruit Pack (one-time, non-consumable). Shown in the store directly below the Premium card ("Mağaza ve Premium" from the main menu, or the crown icon '
                       'in the top bar) during the first 3 days after install, and as a banner on the Headquarters screen. It grants 150,000 ₺ in-game cash, '
                       '3 days without ads and 3 days of double experience. It can be restored with "Satın alımları geri yükle".'),
              'shot': 'magaza-paketi/iap/acemi.png',
              'loc': {'tr': ('Acemi Paketi', '150.000 ₺ oyun parası, 3 gün reklamsız, 2x XP'),
                      'en-US': ('Recruit Pack', '₺150,000 cash, 3 days ad-free and 2x XP'),
                      'ja': ('新兵パック', 'ゲーム内マネー150,000₺、3日間広告なし、経験値2倍'),
                      'es-ES': ('Pack de Recluta', '150.000 ₺, 3 días sin anuncios y XP x2'),
                      'fr-FR': ('Pack Recrue', '150 000 ₺, 3 jours sans pub et XP x2'),
                      'de-DE': ('Rekrutenpaket', '150.000 ₺, 3 Tage werbefrei und 2x EP')}},
    'premium_yeni': {'ref': 'Premium Yeni Asker 30', 'type': 'NON_CONSUMABLE', 'price': '209.99',
              'note': ('New-recruit price of Premium (one-time, non-consumable, 30% below the regular Premium product). It is offered only during the first 48 hours '
                       'after install, in a "YENİ ASKER İNDİRİMİ" card at the top of the Store ("Mağaza" from the crown icon in the top bar) and on the Headquarters screen, '
                       'with a visible countdown. It unlocks exactly the same features as the regular Premium product and can be restored with "Satın alımları geri yükle".'),
              'shot': 'magaza-paketi/iap/yeni-asker.png',
              'loc': {'tr': ('Premium · Yeni Asker', 'Premium, ilk 48 saate özel %30 indirimli'),
                      'en-US': ('Premium · New Recruit', 'Premium at 30% off for your first 48 hours'),
                      'ja': ('プレミアム・新兵価格', '最初の48時間限定で30%オフのプレミアム'),
                      'es-ES': ('Premium · Recluta', 'Premium con 30% de descuento las primeras 48 h'),
                      'fr-FR': ('Premium · Recrue', 'Premium à -30 % pendant tes 48 premières heures'),
                      'de-DE': ('Premium · Rekrut', 'Premium 30 % günstiger in den ersten 48 Std.')}},
    'hikaye_yeni': {'ref': 'Hikaye Paketi Yeni Asker 30', 'type': 'NON_CONSUMABLE', 'price': '139.99',
              'note': ('New-recruit price of the Story Pack (one-time, non-consumable, 30% below the regular Story Pack product). It is offered only during the first 48 hours '
                       'after install, in a "YENİ ASKER İNDİRİMİ" card at the top of the Store and on the Headquarters screen, with a visible countdown. '
                       'It unlocks exactly the same four stories as the regular Story Pack and can be restored with "Satın alımları geri yükle".'),
              'shot': 'magaza-paketi/iap/yeni-asker.png',
              'loc': {'tr': ('Hikâye Paketi · Yeni Asker', 'Dört hikâye, ilk 48 saate özel %30 indirimli'),
                      'en-US': ('Story Pack · New Recruit', 'All four stories at 30% off for 48 hours'),
                      'ja': ('ストーリーパック・新兵価格', '4つの物語が最初の48時間30%オフ'),
                      'es-ES': ('Paquete Historias · Recluta', 'Las cuatro historias con 30% de descuento 48 h'),
                      'fr-FR': ('Pack Histoires · Recrue', 'Les quatre histoires à -30 % pendant 48 h'),
                      'de-DE': ('Story-Paket · Rekrut', 'Alle vier Geschichten 30 % günstiger für 48 Std.')}},
    'yilbasi_paketi': {'ref': 'Kis Harekati Paketi', 'type': 'NON_CONSUMABLE', 'price': '99.99', 'shot': 'magaza-paketi/iap/kis-harekati.png',
              'note': ('Winter Ops Pack (non-consumable, New Year sale item). Shown at the top of the Store ("Mağaza", crown icon in the top bar) while the in-game New Year sale '
                       'is running (from the release of this version until January 1), with a countdown. It permanently unlocks the Winter Ops cosmetic set (winter armor portrait '
                       'and the "Kış Kurdu" rifle skin in 3D battles, can be toggled in the Store) and also adds 200,000 in-game cash and one Promotion Order once. Restorable with '
                       '"Satın alımları geri yükle" (cash and promotion are not granted again on restore).'),
              'loc': {'tr': ('Kış Harekâtı Paketi', 'Kış zırh seti, Kış Kurdu tüfeği, 200.000 ₺ ve Terfi Emri'), 'en-US': ('Winter Ops Pack', 'Winter armor set, Winter Wolf rifle, ₺200,000 and a promotion'),
                      'ja': ('冬季作戦パック', '冬季アーマー、ウィンターウルフ銃、200,000₺、昇進命令'), 'es-ES': ('Pack Operación Invierno', 'Armadura de invierno, rifle Lobo, 200.000 ₺ y ascenso'),
                      'fr-FR': ('Pack Opération Hiver', "Armure d'hiver, fusil Loup d'Hiver, 200 000 ₺ et promotion"), 'de-DE': ('Winter-Einsatz-Paket', 'Winterrüstung, Winterwolf-Gewehr, 200.000 ₺, Beförderung')}},
}


def _pp(iid, price):
    url = f'/v2/inAppPurchases/{iid}/pricePoints?filter[territory]=TUR&limit=200'
    while url:
        r = call('GET', url)
        for x in r['data']:
            if x['attributes'].get('customerPrice') == price: return x['id']
        nxt = r.get('links', {}).get('next'); url = nxt.replace(BASE, '') if nxt else None
    raise SystemExit('Fiyat noktası yok: ' + price)


# Yılbaşı kampanyası 1.1.18: mağaza fiyatı DEĞİŞMEZ (%50 planı iptal; %20 indirim oyunda premium_ind/hikaye_ind ile).
# fiyatplan yalnızca KMP_IPTAL=1 ile eski fiyatlara sıfırlama için kalır.
FIYAT_PLAN = {}
# 1.1.27: Hikâye Paketi 6 hikâyeye çıktı → ₺199,99 (indirimli %20 ve yeni asker %30 aynı oranda)
FIYAT_HEMEN = {'hikaye': '199.99', 'hikaye_ind': '159.99', 'hikaye_yeni': '139.99'}
KMP_BAS, KMP_BIT = os.environ.get('KMP_BAS', '2026-12-18'), os.environ.get('KMP_BIT', '2027-01-01')


def _schedule(iid, entries):
    inc = []; refs = []
    for i, (start, end, pp) in enumerate(entries):
        rid = '${p%d}' % i; refs.append({'type': 'inAppPurchasePrices', 'id': rid})
        inc.append({'type': 'inAppPurchasePrices', 'id': rid, 'attributes': {'startDate': start, 'endDate': end},
                    'relationships': {'inAppPurchasePricePoint': {'data': {'type': 'inAppPurchasePricePoints', 'id': pp}}}})
    return call('POST', '/v1/inAppPurchasePriceSchedules', {'data': {'type': 'inAppPurchasePriceSchedules', 'relationships': {
        'inAppPurchase': {'data': {'type': 'inAppPurchases', 'id': iid}}, 'baseTerritory': {'data': {'type': 'territories', 'id': 'TUR'}},
        'manualPrices': {'data': refs}}}, 'included': inc}, ok=(200, 201))


def fiyatplan():
    iaps = {p['attributes']['productId'].split('.')[-1]: p['id'] for p in call('GET', f'/v1/apps/{APP_ID}/inAppPurchasesV2?limit=50')['data']}
    iptal = os.environ.get('KMP_IPTAL', '0') == '1'
    for k, (normal, sale) in FIYAT_PLAN.items():
        iid = iaps[k]; pn = _pp(iid, normal)
        ent = [(None, None, pn)] if iptal else [(None, KMP_BAS, pn), (KMP_BAS, KMP_BIT, _pp(iid, sale)), (KMP_BIT, None, pn)]
        _schedule(iid, ent); log('Plan:', k, normal, '→', 'iptal' if iptal else f'{sale} ({KMP_BAS}) → {normal} ({KMP_BIT})')
    if not iptal:
        for k, pr in FIYAT_HEMEN.items():
            _schedule(iaps[k], [(None, None, _pp(iaps[k], pr))]); log('Yeni fiyat:', k, pr)
    for k in list(FIYAT_PLAN) + list(FIYAT_HEMEN):
        sch = call('GET', f"/v1/inAppPurchasePriceSchedules/{iaps[k]}/manualPrices?include=inAppPurchasePricePoint&limit=50", ok=(200, 404))
        pts = {x['id']: x['attributes'].get('customerPrice') for x in sch.get('included', []) if x['type'] == 'inAppPurchasePricePoints'}
        rows = [(m['attributes'].get('startDate'), m['attributes'].get('endDate'), pts.get(m['relationships']['inAppPurchasePricePoint']['data']['id'])) for m in sch.get('data', [])]
        log('KONTROL', k, sorted(rows, key=lambda r: r[0] or ''))


def iapnew():
    key = os.environ.get('IAP_KEY', 'acemi'); cfg = NEW_IAP[key]
    pid_full = 'com.gulergamestudios.buyukyemin.' + key
    iaps = call('GET', f'/v1/apps/{APP_ID}/inAppPurchasesV2?limit=50')['data']
    ex = [p for p in iaps if p['attributes']['productId'] == pid_full]
    if ex:
        iid = ex[0]['id']; log('Ürün zaten var:', key, ex[0]['attributes']['state'])
    else:
        iid = call('POST', '/v2/inAppPurchases', {'data': {'type': 'inAppPurchases', 'attributes': {
            'name': cfg['ref'], 'productId': pid_full, 'inAppPurchaseType': cfg['type'], 'reviewNote': cfg['note'], 'familySharable': False},
            'relationships': {'app': {'data': {'type': 'apps', 'id': APP_ID}}}}})['data']['id']
        log('Ürün oluşturuldu:', key, iid)
    # yerelleştirmeler
    have = {l['attributes']['locale']: l for l in call('GET', f'/v2/inAppPurchases/{iid}/inAppPurchaseLocalizations?limit=20')['data']}
    for loc, (nm, ds) in cfg['loc'].items():
        if loc in have:
            call('PATCH', f"/v1/inAppPurchaseLocalizations/{have[loc]['id']}", {'data': {'type': 'inAppPurchaseLocalizations', 'id': have[loc]['id'], 'attributes': {'name': nm, 'description': ds}}})
        else:
            call('POST', '/v1/inAppPurchaseLocalizations', {'data': {'type': 'inAppPurchaseLocalizations', 'attributes': {'locale': loc, 'name': nm, 'description': ds},
                  'relationships': {'inAppPurchaseV2': {'data': {'type': 'inAppPurchases', 'id': iid}}}}}, ok=(200, 201, 409))
    log('Yerelleştirmeler tamam')
    # fiyat (Türkiye taban)
    pp = None; url = f'/v2/inAppPurchases/{iid}/pricePoints?filter[territory]=TUR&limit=200'
    while url and not pp:
        r = call('GET', url)
        for x in r['data']:
            if x['attributes'].get('customerPrice') == cfg['price']: pp = x['id']; break
        nxt = r.get('links', {}).get('next'); url = nxt.replace(BASE, '') if nxt else None
    if not pp:
        allp = []; url = f'/v2/inAppPurchases/{iid}/pricePoints?filter[territory]=TUR&limit=200'
        while url:
            r = call('GET', url); allp += [(float(x['attributes']['customerPrice']), x['id']) for x in r['data']]
            nxt = r.get('links', {}).get('next'); url = nxt.replace(BASE, '') if nxt else None
        lo = [x for x in allp if x[0] <= float(cfg['price'])]
        if not lo: log('Fiyat noktası bulunamadı', cfg['price']); raise SystemExit(1)
        best = max(lo); pp = best[1]; log('Tam fiyat yok, en yakın alt fiyat:', best[0])
    call('POST', '/v1/inAppPurchasePriceSchedules', {'data': {'type': 'inAppPurchasePriceSchedules', 'relationships': {
        'inAppPurchase': {'data': {'type': 'inAppPurchases', 'id': iid}}, 'baseTerritory': {'data': {'type': 'territories', 'id': 'TUR'}},
        'manualPrices': {'data': [{'type': 'inAppPurchasePrices', 'id': '${p1}'}]}}},
        'included': [{'type': 'inAppPurchasePrices', 'id': '${p1}', 'attributes': {'startDate': None},
                      'relationships': {'inAppPurchasePricePoint': {'data': {'type': 'inAppPurchasePricePoints', 'id': pp}}}}]}, ok=(200, 201, 409))
    log('Fiyat ayarlandı: TRY', cfg['price'])
    # ülkeler
    terr = []; url = '/v1/territories?limit=200'
    while url:
        r = call('GET', url); terr += [{'type': 'territories', 'id': t['id']} for t in r['data']]
        nxt = r.get('links', {}).get('next'); url = nxt.replace(BASE, '') if nxt else None
    call('POST', '/v1/inAppPurchaseAvailabilities', {'data': {'type': 'inAppPurchaseAvailabilities', 'attributes': {'availableInNewTerritories': True},
          'relationships': {'inAppPurchase': {'data': {'type': 'inAppPurchases', 'id': iid}}, 'availableTerritories': {'data': terr}}}}, ok=(200, 201, 409))
    log('Satış ülkeleri:', len(terr))
    global SHOT
    SHOT = cfg['shot']; upload_shot(iid); log('İnceleme görseli yüklendi')
    for _ in range(40):
        sh = call('GET', f'/v2/inAppPurchases/{iid}/appStoreReviewScreenshot', ok=(200, 404)).get('data') or {}
        ds = ((sh.get('attributes') or {}).get('assetDeliveryState') or {}).get('state')
        log('Görsel durumu:', ds)
        if ds == 'COMPLETE': break
        if ds == 'FAILED': raise SystemExit('Görsel işlenemedi')
        time.sleep(15)
    if os.environ.get('IAP_SUBMIT', '1') == '1':
        r = call('POST', '/v1/inAppPurchaseSubmissions', {'data': {'type': 'inAppPurchaseSubmissions', 'relationships': {'inAppPurchaseV2': {'data': {'type': 'inAppPurchases', 'id': iid}}}}}, ok=(200, 201, 409))
        log('Gönderim yanıtı:', json.dumps(r, ensure_ascii=False)[:600])
    time.sleep(20); st = call('GET', f'/v2/inAppPurchases/{iid}')['data']['attributes']['state']; log('Ürün durumu:', st)


def iapinfo():
    try:
        aa = call('GET', f'/v1/apps/{APP_ID}/appAvailabilityV2', ok=(200, 404))
        if aa.get('data'):
            ta = call('GET', f"/v2/appAvailabilities/{aa['data']['id']}/territoryAvailabilities?limit=200")['data']
            on = [t for t in ta if t['attributes'].get('available')]
            log('UYGULAMA_ULKE', len(on), '/', len(ta), sorted({t['attributes'].get('contentStatuses', ['?'])[0] for t in ta}))
    except SystemExit: pass
    iaps = call('GET', f'/v1/apps/{APP_ID}/inAppPurchasesV2?limit=50')['data']
    for p in iaps:
        pid = p['attributes']['productId'].split('.')[-1]
        try:
            sch = call('GET', f"/v1/inAppPurchasePriceSchedules/{p['id']}/manualPrices?include=inAppPurchasePricePoint,territory&limit=50", ok=(200, 404))
            if not sch.get('included'): log('SCH', pid, json.dumps(sch)[:300])
            pp = {x['id']: x['attributes'].get('customerPrice') for x in sch.get('included', []) if x['type'] == 'inAppPurchasePricePoints'}
            log('FIYAT', pid, p['attributes'].get('inAppPurchaseType'), p['attributes']['state'], sorted(set(pp.values()))[:6])
        except SystemExit: pass
        try:
            av = call('GET', f"/v2/inAppPurchases/{p['id']}/inAppPurchaseAvailability", ok=(200, 404))
            if av.get('data'):
                aid = av['data']['id']; nt = av['data']['attributes'].get('availableInNewTerritories')
                ts = call('GET', f"/v1/inAppPurchaseAvailabilities/{aid}/availableTerritories?limit=200")
                codes = [t['id'] for t in ts['data']]
                log('ULKE', pid, len(codes), 'yeniUlkeler=', nt, codes[:12])
            else: log('ULKE', pid, 'YOK', json.dumps(av)[:200])
            terr = sorted({x['id'] for x in sch.get('included', []) if x['type'] == 'territories'})
            log('FIYAT_ULKE', pid, terr)
        except SystemExit: pass
        ls = call('GET', f"/v2/inAppPurchases/{p['id']}/inAppPurchaseLocalizations?limit=20")['data']
        log(pid, p['attributes']['state'], json.dumps([(x['id'][:8], x['attributes']) for x in ls], ensure_ascii=False))

def sales():
    import gzip, io, datetime as dt
    vn = os.environ.get('VENDOR', '')
    if not vn:
        r = S.request('GET', BASE + '/v1/salesReports?filter[frequency]=DAILY&filter[reportType]=SALES&filter[reportSubType]=SUMMARY&filter[vendorNumber]=0', headers={'Authorization': 'Bearer ' + token()})
        log('VENDOR_YOK', r.status_code, r.text[:400]); return
    tot = {}
    for d in range(int(os.environ.get('GUN', '30')), 0, -1):
        day = (dt.date.today() - dt.timedelta(days=d)).isoformat()
        r = S.request('GET', BASE + f'/v1/salesReports?filter[frequency]=DAILY&filter[reportType]=SALES&filter[reportSubType]=SUMMARY&filter[vendorNumber]={vn}&filter[reportDate]={day}', headers={'Authorization': 'Bearer ' + token()})
        if r.status_code != 200:
            log('GUN', day, r.status_code, r.text[:120].replace(chr(10), ' ')); continue
        rows = gzip.decompress(r.content).decode().splitlines()
        h = rows[0].split('\t'); ix = {k: i for i, k in enumerate(h)}
        inst = iap = 0; rev = 0.0; per = {}; ctry = {}; app = {}
        for line in rows[1:]:
            c = line.split('\t'); t = c[ix['Product Type Identifier']]; u = int(float(c[ix['Units']] or 0))
            pr = float(c[ix['Developer Proceeds']] or 0) * u
            cur = c[ix['Currency of Proceeds']]
            an = (c[ix['Parent Identifier']] if 'Parent Identifier' in ix and c[ix['Parent Identifier']].strip() else c[ix['Title']] if 'Title' in ix else '?')
            a = app.setdefault(an.strip() or '?', {'ind': 0, 'sat': 0, 'gelir': {}})
            if t in ('1', '1F', '1T', 'F1'): inst += u; a['ind'] += u; ctry[c[ix['Country Code']]] = ctry.get(c[ix['Country Code']], 0) + u
            elif t.startswith('IA') or t in ('FI1',):
                iap += u; rev += pr; k = c[ix['SKU']]; per[k] = per.get(k, 0) + u; a['sat'] += u; a['gelir'][cur] = round(a['gelir'].get(cur, 0) + pr, 2)
        log('GUN', day, 'indirme', inst, 'satin_alma', iap, 'gelir', round(rev, 2), c[ix['Currency of Proceeds']] if rows[1:] else '', per, sorted(ctry.items(), key=lambda x: -x[1])[:4])
        log('UYG', day, json.dumps(app, ensure_ascii=False))

def shots():
    """Sürüm ekran görüntülerini magaza-paketi/ekran'daki yeni setle değiştirir (tr -> tr, diğer diller -> en)."""
    v = find_or_create_version()
    locs = call('GET', f"/v1/appStoreVersions/{v['id']}/appStoreVersionLocalizations?limit=50")['data']
    D = 'magaza-paketi/ekran'
    for L in locs:
        loc = L['attributes']['locale']; pre = 'tr' if loc.startswith('tr') else 'en'
        files = sorted(f for f in os.listdir(D) if f.startswith(pre + '-') and f.endswith('.jpg'))
        sets = call('GET', f"/v1/appStoreVersionLocalizations/{L['id']}/appScreenshotSets?limit=50")['data']
        types = [x['attributes']['screenshotDisplayType'] for x in sets]
        log('Dil', loc, 'mevcut setler', types)
        for x in sets:
            if x['attributes']['screenshotDisplayType'].startswith('APP_IPHONE'):
                call('DELETE', f"/v1/appScreenshotSets/{x['id']}")
        sid = call('POST', '/v1/appScreenshotSets', {'data': {'type': 'appScreenshotSets', 'attributes': {'screenshotDisplayType': 'APP_IPHONE_67'},
                   'relationships': {'appStoreVersionLocalization': {'data': {'type': 'appStoreVersionLocalizations', 'id': L['id']}}}}})['data']['id']
        for f in files:
            data = open(os.path.join(D, f), 'rb').read()
            r = call('POST', '/v1/appScreenshots', {'data': {'type': 'appScreenshots', 'attributes': {'fileName': f, 'fileSize': len(data)},
                     'relationships': {'appScreenshotSet': {'data': {'type': 'appScreenshotSets', 'id': sid}}}}})['data']
            for op in r['attributes']['uploadOperations']:
                chunk = data[op['offset']:op['offset'] + op['length']]
                hdr = {h['name']: h['value'] for h in op['requestHeaders']}
                q = requests.request(op['method'], op['url'], data=chunk, headers=hdr)
                if q.status_code >= 300:
                    print('Yükleme hatası', q.status_code, q.text[:300]); raise SystemExit(1)
            call('PATCH', f"/v1/appScreenshots/{r['id']}", {'data': {'type': 'appScreenshots', 'id': r['id'],
                 'attributes': {'uploaded': True, 'sourceFileChecksum': hashlib.md5(data).hexdigest()}}})
            log('Yüklendi', loc, f)
    time.sleep(20)
    for L in locs:
        for x in call('GET', f"/v1/appStoreVersionLocalizations/{L['id']}/appScreenshotSets?limit=50")['data']:
            sh = call('GET', f"/v1/appScreenshotSets/{x['id']}/appScreenshots?limit=20")['data']
            log('Kontrol', L['attributes']['locale'], x['attributes']['screenshotDisplayType'], [y['attributes'].get('assetDeliveryState', {}).get('state') for y in sh])


def kategori():
    """Oyun alt kategorilerini gösterir; KATEGORI_YAZ=1 ise Strateji + Rol Yapma yapar."""
    infos = call('GET', f'/v1/apps/{APP_ID}/appInfos?include=primaryCategory,primarySubcategoryOne,primarySubcategoryTwo,secondaryCategory')['data']
    for i in infos:
        rel = i['relationships']
        g = lambda k: (rel.get(k, {}).get('data') or {}).get('id')
        log('AppInfo', i['id'], i['attributes'].get('appStoreState') or i['attributes'].get('state'),
            'ana:', g('primaryCategory'), 'alt1:', g('primarySubcategoryOne'), 'alt2:', g('primarySubcategoryTwo'), 'ikincil:', g('secondaryCategory'))
    if os.environ.get('KATEGORI_YAZ') != '1':
        return
    hedef = [i for i in infos if (i['attributes'].get('appStoreState') or i['attributes'].get('state')) not in ('READY_FOR_SALE', 'READY_FOR_DISTRIBUTION')]
    if not hedef:
        log('Düzenlenebilir uygulama bilgisi yok; taslak sürüm açılıyor:', VERSION)
        find_or_create_version()
        time.sleep(5)
        infos = call('GET', f'/v1/apps/{APP_ID}/appInfos')['data']
        hedef = [i for i in infos if (i['attributes'].get('appStoreState') or i['attributes'].get('state')) not in ('READY_FOR_SALE', 'READY_FOR_DISTRIBUTION')]
        log('Düzenlenebilir bilgi:', [(i['id'], i['attributes'].get('appStoreState') or i['attributes'].get('state')) for i in hedef])
    for i in hedef:
        r = S.request('PATCH', BASE + f"/v1/appInfos/{i['id']}", json={'data': {'type': 'appInfos', 'id': i['id'], 'relationships': {
            'primaryCategory': {'data': {'type': 'appCategories', 'id': 'GAMES'}},
            'primarySubcategoryOne': {'data': {'type': 'appCategories', 'id': 'GAMES_STRATEGY'}},
            'primarySubcategoryTwo': {'data': {'type': 'appCategories', 'id': 'GAMES_ROLE_PLAYING'}}}}},
            headers={'Authorization': 'Bearer ' + token(), 'Content-Type': 'application/json'})
        log('Kategori güncelleme', i['id'], r.status_code, r.text[:400].replace(chr(10), ' '))


def yorumlar():
    """Son App Store yorumları ve puanları (yazılı yorumlar; yıldızsız puanlar API'de görünmez)."""
    r = call('GET', f'/v1/apps/{APP_ID}/customerReviews?sort=-createdDate&limit=30&exists[publishedResponse]=false')['data']
    r2 = call('GET', f'/v1/apps/{APP_ID}/customerReviews?sort=-createdDate&limit=30')['data']
    seen = set()
    for x in r2 + r:
        if x['id'] in seen:
            continue
        seen.add(x['id']); a = x['attributes']
        log('Yorum', a.get('createdDate', '')[:16], a.get('territory'), '★' * int(a.get('rating') or 0), '|', (a.get('title') or '').replace(chr(10), ' '), '|', (a.get('body') or '').replace(chr(10), ' ')[:600])
    status()


def yanitla():
    """scripts/yanitlar.json'daki başlıklara göre, henüz cevaplanmamış yorumlara geliştirici cevabı yazar."""
    Y = json.load(open(os.path.join(os.path.dirname(__file__), 'yanitlar.json'), encoding='utf-8'))
    r = call('GET', f'/v1/apps/{APP_ID}/customerReviews?sort=-createdDate&limit=50&exists[publishedResponse]=false')['data']
    done = set()
    for x in r:
        t = (x['attributes'].get('title') or '').strip()
        if t in Y and t not in done:
            try:
                q = call('POST', '/v1/customerReviewResponses', {'data': {'type': 'customerReviewResponses', 'attributes': {'responseBody': Y[t]},
                         'relationships': {'review': {'data': {'type': 'customerReviews', 'id': x['id']}}}}})
            except SystemExit:
                q = None
            log('CEVAP', t, 'TAMAM' if q is not None else 'HATA'); done.add(t)
    log('Eşleşmeyen başlıklar:', [t for t in Y if t not in done])


{'prepare': prepare, 'yorumlar': yorumlar, 'shots': shots, 'kategori': kategori, 'sales': sales, 'submit': submit, 'status': status, 'iapinfo': iapinfo, 'withdraw': withdraw, 'resubmit': resubmit, 'release': release, 'ship': ship, 'swap': swap, 'iapnew': iapnew, 'fiyatplan': fiyatplan, 'yanitla': yanitla}[MODE]()
