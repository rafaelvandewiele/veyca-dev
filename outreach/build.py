#!/usr/bin/env python3
"""
Bouwt het master-outreachdocument op uit:
  1. de bestaande 100 concepten in UK_OUTREACH_CONCEPTEN.txt
  2. de nieuwe leads in NEW_LEADS (hieronder)

Genereert:
  - MAILS.md            : alle e-mailconcepten, gestructureerd per land/categorie
  - ALLEEN_TELEFOON.md  : bedrijven zonder e-mail (alleen telefoonnummer)
  - leads.csv           : platte index van alle leads

Er wordt NIETS verzonden. Dit script genereert alleen documenten.
"""
import csv
import re
from pathlib import Path

ROOT = Path("/Users/rafaelvandewiele/Developer/veyca-dev")
OUT = ROOT / "outreach"
SOURCE = ROOT / "UK_OUTREACH_CONCEPTEN.txt"

FROM = "hello@veyca.dev"

# E-mails die al verstuurd zijn (niet opnieuw in het document)
ALREADY_VERSEND = {
    "sweethair@outlook.be",
    "jamiepickstock@btinternet.com",
    "sandraleem88@gmail.com",
    "deniselouisehair@gmail.com",
    "collywestoncommunityshop@gmail.com",
    # Verzonden 2026-12-25 (eerste TOP15 batch)
    "cleancutcanines@gmail.com",
    "nashlandscaping@hotmail.co.uk",
    "lethalad@hotmail.com",
    "info@handcrossbutchers.co.uk",
    "clean.cut1995@hotmail.co.uk",
    "manandvancrawley@hotmail.com",
    "blades.hair.beauty@btconnect.com",
    "amysnails@hotmail.co.uk",
    "luxbeautyclinic@icloud.com",
    "seanmachillicuddy@hotmail.com",
    "marclandscapes@hotmail.com",
    "leezaf9029@gmail.com",
    "mobiledoggroomercork@gmail.com",
    "mirrorfinishprovaleting@gmail.com",
    "dfowlercounselling@hotmail.com",
    # Verzonden 2026-12-25 (TOP15 V2 batch)
    "jprbutcher@hotmail.co.uk",
    "harbourblooms@hotmail.co.uk",
    "mellynbakes@aol.com",
    "enquiries@smallstickscafe.co.uk",
    "info@thegalley-horning.co.uk",
    "lburtplumbing@gmail.com",
    "R2electricalltd@gmail.com",
    "r2electricalltd@gmail.com",
    "markcrabbe@hotmail.co.uk",
    "garethjnoyes@gmail.com",
    "joe.booker20@outlook.com",
    "charlotte.goode-bond@outlook.com",
    "l.clarkfryer@gmail.com",
    "naileditbyesther@gmail.com",
    "jana.twinney@gmail.com",
    "jlknight23@yahoo.com",
    # Verzonden 2026-12-25 (TOP15 V3 batch)
    "villagecafeabbots@hotmail.com",
    "ramseysbar@gmail.com",
    "thegreatwhytecoffee@hotmail.com",
    "farmerscs@yahoo.com",
    "doreenscornercafe@gmail.com",
    "thehappybap@yahoo.co.uk",
    "secp28@hotmail.co.uk",
    "cemaes@outlook.com",
    "marleyloulou@me.com",
    "tuttifrutti.inverurie@gmail.com",
    "fallenmoontattoo@gmail.com",
    "kaylock51@gmail.com",
    "villageventure@yahoo.com",
    "Ramsey7days@outlook.com",
    "ramsey7days@outlook.com",
    "vktanugrah@outlook.com",
}
CC = "hello@veyca.dev"

# ---------------------------------------------------------------------------
# 1. Bestaande concepten parsen
# ---------------------------------------------------------------------------
def parse_existing():
    text = SOURCE.read_text(encoding="utf-8")
    leads = []
    # Elke lead begint met "## <nummer>. <Naam>"
    pattern = re.compile(r"^## (\d+)\. (.+)$", re.M)
    matches = list(pattern.finditer(text))
    category = "Overig"
    for i, m in enumerate(matches):
        start = m.end()
        end = matches[i + 1].start() if i + 1 < len(matches) else len(text)
        block = text[start:end]
        # Bepaal categorie uit de laatste "# " kop vóór deze lead
        prefix = text[:m.start()]
        heads = re.findall(r"^# ([^\n]+)$", prefix, re.M)
        if heads:
            category = heads[-1].strip()
        aan = re.search(r"\*\*Aan:\*\* ([^\s]+)", block)
        onderwerp = re.search(r"\*\*Onderwerp:\*\* ([^\n]+)", block)
        # Body = alles na de onderwerpregel, tot aan "---" of einde
        body = ""
        if onderwerp:
            after = block[onderwerp.end():]
            after = after.split("\n---")[0]
            body = after.strip()
        leads.append({
            "nr": int(m.group(1)),
            "naam": m.group(2).strip(),
            "email": aan.group(1).strip() if aan else "",
            "onderwerp": onderwerp.group(1).strip() if onderwerp else "",
            "body": body,
            "categorie": category,
            "land": "UK",
            "bron": "UK_OUTREACH_CONCEPTEN.txt",
        })
    return leads

# ---------------------------------------------------------------------------
# 2. Nieuwe leads
#    (naam, email, onderwerp, openingszin, wat_ze_doen, categorie, land, telefoon)
# ---------------------------------------------------------------------------
NEW_LEADS = [
    # --- Nieuwe UK: cafés / winkels / horeca ---
    ("The Village Cafe", "villagecafeabbots@hotmail.com", "The Village Cafe", "Abbots Langley", "your café on 32 High St, Abbots Langley (WD5 0AR)", "Cafés & horeca", "UK", "01923 270093"),
    ("The Tic Tocory", "marleyloulou@me.com", "The Tic Tocory", "Pett, Hastings", "your bespoke tearoom at 3 The Lyndens, Pett Rd, Hastings (TN35 4HD)", "Cafés & horeca", "UK", "01424 814554"),
    ("Cottage Store & Post Office", "cottagestore12@gmail.com", "Cottage Store & Post Office", "Holt Heath, Worcester", "your village convenience store and post office in Holt Heath, Worcester (WR6 6NA)", "Winkels", "UK", "01905 620439"),
    ("Braemou Inn", "cyoung75@btinternet.com", "Braemou Inn", "Hopeman", "your pub on 1 Cooper St, Hopeman", "Cafés & horeca", "UK", "01343 835186"),
    ("The Duffus Inn", "theduffusinn@hotmail.com", "The Duffus Inn", "Duffus", "your bar and restaurant on 1 Hopeman Rd, Duffus", "Cafés & horeca", "UK", "01343 835222"),
    ("The Station Hotel", "debstationhotel@aol.com", "The Station Hotel", "Hopeman", "your bar, restaurant and hotel on 36 Harbour St, Hopeman", "Cafés & horeca", "UK", "01343 830258"),
    ("Costcutter Hopeman", "vktanugrah@outlook.com", "Costcutter Hopeman", "Hopeman", "your retail store on 19-21 Harbour St, Hopeman", "Winkels", "UK", "01343 835995"),
    ("Hopeman Post Office Stores", "gardinerblyth@gmail.com", "Hopeman Post Office Stores", "Hopeman", "your post office and retail store on 51 Harbour St, Hopeman", "Winkels", "UK", "01343 835325"),
    ("The Sandwich Bar", "ramseysbar@gmail.com", "The Sandwich Bar", "Ramsey", "your breakfast and lunch spot at 84 High Street, Ramsey", "Cafés & horeca", "UK", ""),
    ("Leo's Café Bar and Bistro", "leoscafebistrouk@gmail.com", "Leo's Café Bar and Bistro", "Ramsey", "your family-run restaurant at 4 Great Whyte, Ramsey", "Cafés & horeca", "UK", ""),
    ("Loades of Cakes", "loadesofcakes@outlook.com", "Loades of Cakes", "Ramsey", "your family-run cakery at 70 High Street, Ramsey", "Bakkerijen & zoet", "UK", ""),
    ("Great Whyte Cafe", "thegreatwhytecoffee@hotmail.com", "Great Whyte Cafe", "Ramsey", "your family-owned café at 38 Great Whyte, Ramsey", "Cafés & horeca", "UK", "01487 209334"),
    ("Farmer's Coffee Shop", "farmerscs@yahoo.com", "Farmer's Coffee Shop", "Ramsey", "your local café at 18 Great Whyte, Ramsey", "Cafés & horeca", "UK", ""),
    ("Windmill Bakery", "windmill_bakery@yahoo.co.uk", "Windmill Bakery", "Ramsey", "your mobile bakery at the Saturday market on Great Whyte, Ramsey", "Bakkerijen & zoet", "UK", ""),
    ("The Little Fenland Eco Shop", "LittleFenlandEco@outlook.com", "The Little Fenland Eco Shop", "Ramsey", "your eco shop at 28a Great Whyte, Ramsey", "Winkels", "UK", ""),
    ("Wades Hardware Store", "shop@wades.co.uk", "Wades Hardware Store", "Ramsey", "your hardware store at 74-78 Great Whyte, Ramsey", "Winkels", "UK", ""),
    ("7 Days Convenience Store", "Ramsey7days@outlook.com", "7 Days Convenience Store", "Ramsey", "your convenience store at 50A Field Road, Ramsey", "Winkels", "UK", ""),
    ("Harlequin Party Shop", "kaylock51@gmail.com", "Harlequin Party Shop", "Ramsey", "your party shop at Unit 2, Bodsey Farm, Ramsey", "Winkels", "UK", ""),
    ("Adorn Boutique", "adorn_lifestylestore@gmail.com", "Adorn Boutique", "Ramsey", "your jewellery, clothing and gifts boutique at 10 Great Whyte, Ramsey", "Winkels", "UK", ""),
    ("Best Wishes Cards and Gifts", "ramseybestwishes@gmail.com", "Best Wishes Cards and Gifts", "Ramsey", "your cards and gifts shop at 6-8 Great Whyte, Ramsey", "Winkels", "UK", ""),
    ("Edwards of Upwood Farm Shop", "h.edwards629@btinternet.com", "Edwards of Upwood Farm Shop", "Upwood", "your family-owned farm shop at 21 High Street, Upwood", "Winkels", "UK", ""),
    ("Fallen Moon Tattoo Shop", "fallenmoontattoo@gmail.com", "Fallen Moon Tattoo Shop", "Ramsey", "your tattoo shop at 72a High Street, Ramsey", "Schoonheid & verzorging", "UK", ""),
    ("Pet Havens", "sales@pethavens.co.uk", "Pet Havens", "Ramsey", "your pet supplies shop at Unit 1, Spring Court, Ramsey", "Winkels", "UK", ""),
    ("Tutti Frutti", "tuttifrutti.inverurie@gmail.com", "Tutti Frutti", "Inverurie", "your sweet shop at 10 West High Street, Inverurie (AB51 3SA)", "Bakkerijen & zoet", "UK", ""),
    ("Sinclair Cycles Loch Leven", "sinclaircycles@yahoo.com", "Sinclair Cycles Loch Leven", "Kinross", "your e-bike shop at Channel Farm, Kinross (KY13 9HD)", "Winkels", "UK", "07753 708934"),
    ("Marian's of Perth", "mariansofperth@aol.com", "Marian's of Perth", "Perth", "your independent fashion store at 2-10 North Methven Street, Perth", "Winkels", "UK", "01738 622884"),
    ("McCash's Country Store", "advicemccash@gmail.com", "McCash's Country Store", "Perth", "your country store at 1 Feus Road, Perth (PH1 2AS)", "Winkels", "UK", "01738 623245"),
    ("The Card Gallery", "reidhouse@talktalk.net", "The Card Gallery", "Blairgowrie", "your card and Scottish-made gifts shop at 23 Allan Street, Blairgowrie", "Winkels", "UK", "01250 876444"),
    ("Caffi Banc", "cemaes@outlook.com", "Caffi Banc", "Cemaes, Anglesey", "your vintage-style café at 36 High Street, Cemaes (LL67 0HL)", "Cafés & horeca", "UK", "01407 710004"),
    ("Cemaes Village Venture", "villageventure@yahoo.com", "Cemaes Village Venture", "Cemaes, Anglesey", "your community shop at 20 High Street, Cemaes (LL67 0HH)", "Winkels", "UK", "07837 398573"),
    ("Middle House Kitchen & Deli", "middlehousekitchen@yahoo.com", "Middle House Kitchen & Deli", "Mayfield", "your delicatessen in Mayfield, East Sussex", "Cafés & horeca", "UK", "01435 872993"),
    ("Bliss Cakes by Hannah", "Blisscakesbyhannah@gmail.com", "Bliss Cakes by Hannah", "Mayfield", "your made-to-order cake business in Mayfield", "Bakkerijen & zoet", "UK", ""),
    ("Whites Gardens", "whitesgarden@gmail.com", "Whites Gardens", "Mayfield", "your nursery and smallholding in Mayfield", "Winkels", "UK", "07718 317256"),
    ("The Nomadic Kitchen", "sarahleary@sky.com", "The Nomadic Kitchen", "Wingrave", "your catering business in Wingrave", "Cafés & horeca", "UK", "07769 730946"),
    ("Good for a Pud", "goodforapud@gmail.com", "Good for a Pud", "Wingrave", "your pudding business in Wingrave", "Bakkerijen & zoet", "UK", "07510 999349"),
    ("Lisa @thecakecreator_", "lisatocher@outlook.com", "Lisa @thecakecreator_", "Wingrave", "your cake business in Wingrave", "Bakkerijen & zoet", "UK", ""),
    ("Culworth Garage", "culworthgarage@aol.com", "Culworth Garage", "Culworth, Banbury", "your garage on Banbury Lane, Culworth (OX17 2AY)", "Trades & diensten", "UK", "01295 768976"),

    # --- Nieuwe UK: kappers / schoonheid ---
    ("Goldilox Hair Salon", "Goldiloxhairsalonramsey@gmail.com", "Goldilox Hair Salon", "Ramsey", "your unisex hair salon at 34 High Street, Ramsey", "Kappers & schoonheid", "UK", "01487 814838"),
    ("Jade Jones Hairstylists", "Jjhairdressing@icloud.com", "Jade Jones Hairstylists", "Ramsey", "your hair, nails, tans and beauty salon at 13 Great Whyte, Ramsey", "Kappers & schoonheid", "UK", ""),
    ("Lasting Impressions", "Lastingimpressionsramsey@yahoo.com", "Lasting Impressions", "Ramsey", "your nails and beauty salon at 108a High Street, Ramsey", "Kappers & schoonheid", "UK", "01487 815457"),
    ("Ace of Blades", "dogan511@hotmail.co.uk", "Ace of Blades", "Inverurie", "your barbers at 21 West High Street, Inverurie (AB51 3SA)", "Kappers & schoonheid", "UK", "01467 268847"),
    ("Aesthetics Beauty by Martina Mackay", "martina@aestheticsbeautyinverurie.co.uk", "Aesthetics Beauty by Martina Mackay", "Inverurie", "your aesthetics and skin clinic on Garioch Road, Inverurie", "Kappers & schoonheid", "UK", "07885 760084"),
    ("Alanna's Beauty Houz", "alannasbeautyhouz@outlook.com", "Alanna's Beauty Houz", "Inverurie", "your beauty therapy studio at The Hub, 66 Market Place, Inverurie", "Kappers & schoonheid", "UK", "07881 094752"),
    ("Aleca Style Collective", "aleca@alecastylecollective.co.uk", "Aleca Style Collective", "Inverurie", "your ladies clothing and gifts boutique at 34 High Street, Inverurie", "Winkels", "UK", "01467 460106"),
    ("Belle Marie", "rhea@bellemarie.co.uk", "Belle Marie", "Inverurie", "your nail and beauty salon at The Hub, 66 Market Place, Inverurie", "Kappers & schoonheid", "UK", ""),
    ("Cushty Cut Barber", "cushtycut.barbershop@gmail.com", "Cushty Cut Barber", "Inverurie", "your hairdressing salon at 77 High Street, Inverurie", "Kappers & schoonheid", "UK", "07596 193497"),
    ("Dainty Doll Beauty Studio", "daintydollaberdeen@yahoo.co.uk", "Dainty Doll Beauty Studio", "Inverurie", "your beauty studio at Chelsea House Clinic, 30 West High Street, Inverurie", "Kappers & schoonheid", "UK", "07545 310092"),
    ("Grade A Barbers", "gradeabarbers@outlook.com", "Grade A Barbers", "Inverurie", "your gents barbers at 16 High Street, Inverurie", "Kappers & schoonheid", "UK", "07763 855999"),
    ("Inverurie Nails & Spa", "inverurie.nails8@gmail.com", "Inverurie Nails & Spa", "Inverurie", "your beauty salon at 2 Constitution Street, Inverurie", "Kappers & schoonheid", "UK", "07881 066789"),
    ("Jolie Nails & Spa", "jolienail2025@gmail.com", "Jolie Nails & Spa", "Inverurie", "your professional nail care salon at 2 Burn Lane, Inverurie", "Kappers & schoonheid", "UK", "07507 386688"),
    ("Kasa Hair Studio", "kasahairstudio@outlook.com", "Kasa Hair Studio", "Inverurie", "your hair salon at Shop 3 Falconer Court, Inverurie", "Kappers & schoonheid", "UK", "01467 626038"),
    ("Loxx + Toxx", "melaniebventurini@hotmail.co.uk", "Loxx + Toxx", "Inverurie", "your beauty salon at Office 10, 30 West High Street, Inverurie", "Kappers & schoonheid", "UK", "07802 489531"),
    ("Nail Avenue", "nailavenue.lynn@gmail.com", "Nail Avenue", "Inverurie", "your nail and beauty salon at The Hub, Market Place, Inverurie", "Kappers & schoonheid", "UK", "07966 341377"),
    ("Paula Garrow Beauty", "paula.garrow@hotmail.co.uk", "Paula Garrow Beauty", "Inverurie", "your beauty salon at 39A West High Street, Inverurie", "Kappers & schoonheid", "UK", "01467 991453"),
    ("RM Hair Studio", "rmhairstudio16@gmail.com", "RM Hair Studio", "Inverurie", "your hair salon at 49C Market Place, Inverurie", "Kappers & schoonheid", "UK", "01467 670000"),
    ("The Hair Bothy", "thehairbothy@mail.uk", "The Hair Bothy", "Inverurie", "your hair salon at 46a West High Street, Inverurie", "Kappers & schoonheid", "UK", "01467 460311"),
    ("GLOW BEAUTY", "glowbeauty141@outlook.com", "GLOW BEAUTY", "Deganwy", "your beauty salon at 141 Station Road, Deganwy", "Kappers & schoonheid", "UK", "01492 473949"),
    ("Sue Quinton Earwax Removal & Foot Clinic", "susiequinton1@gmail.com", "Sue Quinton Foot Clinic", "Deganwy", "your foot clinic at 131 Station Road, Deganwy", "Schoonheid & verzorging", "UK", "07957 867516"),

    # --- Nieuwe UK: trades & diensten ---
    ("SC Garden Care", "scgardencare@putanota.com", "SC Garden Care", "Hopeman", "your garden services business at 22 East Rd, Hopeman", "Trades & diensten", "UK", "07979 927345"),
    ("Thirteen Hammers", "thirteenhammers@outlook.com", "Thirteen Hammers", "Hopeman", "your blacksmith business at 1 Moray St, Hopeman", "Trades & diensten", "UK", "07453 850905"),
    ("Tullochs of Cummingston", "info@tullochofcummingston.co.uk", "Tullochs of Cummingston", "Cummingston", "your building business on Forsyth St, Cummingston", "Trades & diensten", "UK", "01343 835600"),
    ("Sandy Lane Motor Services", "sandylanemotorservices@btconnect.com", "Sandy Lane Motor Services", "Crawley Down", "your garage services business in Crawley Down", "Trades & diensten", "UK", "01342 715247"),
    ("Dan's Garden Services", "Info@dansgardenservices.org.uk", "Dan's Garden Services", "Crawley Down", "your garden services business in Crawley Down", "Trades & diensten", "UK", "07840 036407"),
    ("Callowhill Traditional Windows", "alayton7@hotmail.co.uk", "Callowhill Traditional Windows", "Bishops Castle", "your bespoke hardwood window business near Bishops Castle", "Trades & diensten", "UK", "07967 258649"),
    ("Ben Anthony Welding and Fabrication", "benanthony90@hotmail.com", "Ben Anthony Welding", "Bishops Castle", "your on and off-site welding and fabrication service", "Trades & diensten", "UK", "07792 965553"),
    ("Bishop's Castle Building Supplies", "bishopscastlebuildingsupplies@gmail.com", "Bishop's Castle Building Supplies", "Bishops Castle", "your independent family-run builders merchants in Bishops Castle", "Trades & diensten", "UK", "01588 638666"),
    ("Furniture from the Oaks", "joe@furniturefromtheoaks.co.uk", "Furniture from the Oaks", "Bishops Castle", "your handmade, made-to-measure furniture and bespoke joinery business", "Trades & diensten", "UK", "07958 768810"),
    ("Norman Jones Domestic Appliances", "njdomestics@btinternet.com", "Norman Jones Domestic Appliances", "Bishops Castle", "your appliance repairs and sales business in Bishops Castle", "Trades & diensten", "UK", "01588 638677"),
    ("Ramsey Motors", "nick.ramseymotors@gmail.com", "Ramsey Motors", "Ramsey", "your vehicle repair and servicing business at 110-112 Great Whyte, Ramsey", "Trades & diensten", "UK", ""),
    ("Ramsey Self Store", "jade@ramseyselfstore.com", "Ramsey Self Store", "Ramsey", "your self-storage business at School Farm Drove, Ramsey", "Trades & diensten", "UK", ""),
    ("Peter H Gammons Home Furnishing", "chris@phgammons.co.uk", "Peter H Gammons Home Furnishing", "Ramsey", "your furniture and home furnishing store at 80-86 Great Whyte, Ramsey", "Winkels", "UK", ""),
    ("Steve Breed Motor Engineers", "stevebreeduk@yahoo.co.uk", "Steve Breed Motor Engineers", "Ramsey", "your garage on Ramsey Road, Ramsey Forty Foot", "Trades & diensten", "UK", ""),
    ("G Tinkler Ltd", "g.tinkler.ltd@gmail.com", "G Tinkler Ltd", "Ramsey", "your service, repairs and MOT business at 2 Old Station Road, Ramsey", "Trades & diensten", "UK", ""),
    ("Christopher Pring", "mail@chrispring.co.uk", "Christopher Pring", "Mayfield", "your plumbing, heating and property maintenance business in Mayfield", "Trades & diensten", "UK", "07768 841496"),
    ("LX Electrical", "lxelectricalmaintenance@outlook.com", "LX Electrical", "Mayfield", "your electrical maintenance, lawn mowing and fence repair business in Mayfield", "Trades & diensten", "UK", "07593 085486"),
    ("Mayfield Locks and Carpentry", "Mayfieldlocksandcarpentry@gmail.com", "Mayfield Locks and Carpentry", "Mayfield", "your locksmith, carpentry, plumbing and handyman business in Mayfield", "Trades & diensten", "UK", "07823 325724"),
    ("The Plumber (Mayfield)", "paul_theplumber@btinternet.com", "The Plumber Mayfield", "Mayfield", "your domestic plumbing, bathrooms and central heating business in Mayfield", "Trades & diensten", "UK", "01435 872059"),
    ("Jules Jones Plumbing", "reallygoodplumbing@outlook.com", "Jules Jones Plumbing", "Oxford", "your plumbing business in Osney Island, Oxford", "Trades & diensten", "UK", "07790 961395"),
    ("A & J Builders", "andyrobertsanjbuilders@btinternet.com", "A & J Builders", "Hanslope", "your building business at 57 High Street, Hanslope", "Trades & diensten", "UK", "07981 347429"),
    ("P Beaney Property Services", "Paulbeaney@btinternet.com", "P Beaney Property Services", "Hanslope", "your household repairs, painting, decorating and garden maintenance business in Hanslope", "Trades & diensten", "UK", "07376 372577"),
    ("Val Kirkham & Alison Coe (Catering4Parwich)", "valandjohn.kirkham123@btinternet.com", "Catering4Parwich", "Parwich", "your catering business in Parwich", "Cafés & horeca", "UK", "01335 345921"),
    ("Delia Pegg (Dog Walking & Florist)", "dee.pegg@btinternet.com", "Delia Pegg Pet Care & Florist", "Parwich", "your dog walking, dog grooming, pet care and florist business in Parwich", "Trades & diensten", "UK", "01335 390758"),
    ("M Mumford Electrical Ltd", "mathew.mumford@hotmail.com", "M Mumford Electrical", "Culworth", "your electrical business in Culworth, Banbury", "Trades & diensten", "UK", "07920 523662"),
    ("Wingrave Garage", "wingravegarage@gmail.com", "Wingrave Garage", "Wingrave", "your garage on The Green, Wingrave", "Trades & diensten", "UK", "07340 520985"),
    ("Graham Blease", "grahamblease@yahoo.com", "Graham Blease Decorating", "Wingrave", "your painting and decorating business in Wingrave", "Trades & diensten", "UK", "07521 300724"),
    ("Mark Bowman", "markbowman6619@gmail.com", "Mark Bowman Decorating", "Wingrave", "your painting and decorating business in Wingrave", "Trades & diensten", "UK", "07802 369422"),
    ("Adrian Bystra", "adrian.bystra@outlook.com", "Adrian Bystra Decorating", "Wingrave", "your painting and decorating business in Wingrave", "Trades & diensten", "UK", "07986 597013"),
    ("Painted Earth", "steve.aladdin@btinternet.com", "Painted Earth", "Wingrave", "your painting and decorating business in Wingrave", "Trades & diensten", "UK", "07846 804213"),
    ("L J Waring", "leejwaring@btinternet.com", "L J Waring", "Wingrave", "your decorating business in Wingrave", "Trades & diensten", "UK", "07762 101932"),

    # --- Ierland (geen USA, "UK ofzo") ---
    ("Revel Clonakilty", "revelclonakilty@gmail.com", "Revel", "Clonakilty", "your creative independent business at 54 McCurtain Hill, Clonakilty", "Winkels", "Ierland", "+353 85 860 5050"),
    ("Clonakilty Ice Cream Parlour", "mkeohane@live.ie", "Clonakilty Ice Cream Parlour", "Clonakilty", "your homemade ice cream parlour at 4 McCurtain Hill, Clonakilty", "Bakkerijen & zoet", "Ierland", "+353 23 883 3699"),
    ("Café on the Lane", "marieshayesard@gmail.com", "Café on the Lane", "Clonakilty", "your café on Spillers Lane, Clonakilty", "Cafés & horeca", "Ierland", "+353 86 279 6322"),
    ("LA Beauty Clinic", "labeautyclinic@hotmail.com", "LA Beauty Clinic", "Clonakilty", "your beauty and aesthetic clinic at 29 Ashe Street, Clonakilty", "Kappers & schoonheid", "Ierland", "+353 23 883 4565"),
    ("Crudge's Barber Shop", "crudgesbarbershop@gmail.com", "Crudge's Barber Shop", "Clonakilty", "your traditional barber shop at 21 Rossa Street, Clonakilty", "Kappers & schoonheid", "Ierland", "+353 85 106 4280"),
    ("Fig & Olive Café", "figandolivecafe@gmail.com", "Fig & Olive Café", "Clonakilty", "your family-friendly café at Faxbridge, Clonakilty", "Cafés & horeca", "Ierland", "+353 23 882 1872"),
    ("Brew With A View", "brewwithaview21@gmail.com", "Brew With A View", "Greystones", "your coffee and pizza spot at La Touche Place, Greystones", "Cafés & horeca", "Ierland", "089 986 6492"),
    ("84 Woodfire Pizza", "84woodfire@gmail.com", "84 Woodfire Pizza", "Greystones", "your wood-fired pizza business at the Boat Yard, Greystones Harbour", "Cafés & horeca", "Ierland", "086 034 6740"),
    ("Sweeney's Of Greystones", "sweenysgreystones@gmail.com", "Sweeney's Of Greystones", "Greystones", "your harbour-side tea and drinks spot in Greystones", "Cafés & horeca", "Ierland", "01 287 0923"),
    ("Hot Stuff (Manorhamilton)", "sharondando12@gmail.com", "Hot Stuff", "Manorhamilton", "your fast food business in Manorhamilton", "Cafés & horeca", "Ierland", "071 985 6452"),
    ("Tuck Inn (Manorhamilton)", "bneill38@gmail.com", "Tuck Inn", "Manorhamilton", "your fast food business in Manorhamilton", "Cafés & horeca", "Ierland", "087 141 2165"),
    ("Gurns Restaurant", "felimgurn@gmail.com", "Gurns", "Manorhamilton", "your restaurant in Manorhamilton", "Cafés & horeca", "Ierland", "071 985 5322"),
    ("Village Tea Rooms", "fergusmcgowan@yahoo.co.uk", "Village Tea Rooms", "Dromahair", "your tea rooms in Dromahair", "Cafés & horeca", "Ierland", "086 254 2505"),
    ("Tea Shed Glencar", "glencarteashed@gmail.com", "Tea Shed", "Glencar", "your tea shed in Glencar", "Cafés & horeca", "Ierland", "086 818 3270"),
    ("Manor Fashions", "mawn.dympna@gmail.com", "Manor Fashions", "Manorhamilton", "your ladies clothing shop in Manorhamilton", "Winkels", "Ierland", "087 206 0015"),
    ("Gabriel Flynn Barber", "laragy1@yahoo.co.uk", "Gabriel Flynn Barber", "Manorhamilton", "your barber shop in Manorhamilton", "Kappers & schoonheid", "Ierland", "086 172 3345"),
    ("Tracey Keaney", "tracy.keaney@hotmail.com", "Tracey Keaney", "Manorhamilton", "your barber service in Manorhamilton", "Kappers & schoonheid", "Ierland", "071 985 6970"),

    # --- Derde zoekronde: Cornwall, Devon, Norfolk, Schotland, Noord-Engeland ---
    ("Kings Cafe Shipdham", "kingscafeshipdham@hotmail.com", "Kings Cafe Shipdham", "Shipdham, Norfolk", "your café at 2 Dereham Road, Shipdham (IP25 7NA)", "Cafés & horeca", "UK", "01362 820861"),
    ("Greyhound Inn Hickling", "greyhoundfrontofhouse@gmail.com", "Greyhound Inn Hickling", "Hickling, Norfolk", "your traditional village pub at The Green, Hickling (NR12 0YA)", "Cafés & horeca", "UK", "01692 780709"),
    ("Kreations Hair Salon", "Kreations200@hotmail.com", "Kreations Hair Salon", "Delabole, Cornwall", "your unisex hair salon at 69 High Street, Delabole (PL33 9AH)", "Kappers & schoonheid", "UK", "01840 214706"),
    ("Kelly's Sweet Treats", "kellyssweets@btinternet.com", "Kelly's Sweet Treats", "Delabole, Cornwall", "your sweet and candy cart business in Cornwall", "Bakkerijen & zoet", "UK", "01840 213570"),
    ("Cornish Mole Control", "gilesdungey@gmail.com", "Cornish Mole Control", "Delabole, Cornwall", "your mole control service in Cornwall", "Trades & diensten", "UK", "01840 211740"),
    ("Mel Ensor Plumbing & Heating", "melensor1@aol.com", "Mel Ensor Plumbing & Heating", "Welcombe, Devon", "your plumbing and heating business in Welcombe", "Trades & diensten", "UK", "01288 331367"),
    ("Hamwell Builders", "hamwellbuilders@gmail.com", "Hamwell Builders", "Avonwick, Devon", "your building business in Avonwick", "Trades & diensten", "UK", "01364 73383"),
    ("Sole Care Mobile Foot Service", "katherinemonk@yahoo.co.uk", "Sole Care Mobile Foot Service", "Avonwick, Devon", "your mobile foot care service in Avonwick", "Schoonheid & verzorging", "UK", "07881 229691"),
    ("Kay Luck Psychotherapy", "kay.luck@outlook.com", "Kay Luck Psychotherapy", "Avonwick, Devon", "your psychotherapy and counselling practice", "Trades & diensten", "UK", "07875 955250"),
    ("Thurston Butchers", "thurstonbutchers@gmail.com", "Thurston Butchers", "Thurston, Suffolk", "your butcher shop at 26 School Road, Thurston (IP31 3SR)", "Winkels", "UK", "01359 230933"),
    ("Petrichorcharms", "petrichorcharms@gmail.com", "Petrichorcharms", "Thurston, Suffolk", "your handmade polymer clay jewellery business", "Winkels", "UK", ""),
    ("Bijou by the Sea", "karen.bijoubythesea@gmail.com", "Bijou by the Sea", "Buckie", "your coastal café and restaurant at Portessie, Buckie (AB56 4DJ)", "Cafés & horeca", "UK", "01542 833915"),
    ("Craftworkshop Sedbergh", "craftworkshop@yahoo.com", "Craftworkshop Sedbergh", "Sedbergh, Cumbria", "your handmade crafts co-operative at 61 Main Street, Sedbergh", "Winkels", "UK", "07552 037888"),
    ("The Meat Hook", "themeathooksedbergh@gmail.com", "The Meat Hook", "Sedbergh, Cumbria", "your award-winning butchers shop at 2 Finkle Street, Sedbergh", "Winkels", "UK", "015396 20431"),
    ("Unique Sweets", "uniquesweetsnsavouries@yahoo.co.uk", "Unique Sweets", "Dumfries", "your artisan baking and patisserie business in Dumfries", "Bakkerijen & zoet", "UK", "07980 995531"),
    ("Carol Craig Wooden Toys", "carolcraigwoodentoys@gmail.com", "Carol Craig Wooden Toys", "Dumfries", "your wooden toys shop at 16 Queensberry St, Dumfries", "Winkels", "UK", "01387 249770"),
    ("Gorse & Hare", "gorseandhare@gmail.com", "Gorse & Hare", "Dumfries", "your handmade pieces and workshops business in Dumfries", "Winkels", "UK", ""),
    ("Cresswell Candles and Melts", "cresswellcandlesandmelts@outlook.com", "Cresswell Candles and Melts", "Dumfries", "your candle and melts business in Dumfries", "Winkels", "UK", "07540 491541"),
    ("Solway Scents", "l.mcharrie@aol.com", "Solway Scents", "Dumfries", "your scents shop in The Loreburne Shopping Centre, Dumfries", "Winkels", "UK", "07912 185359"),
    ("White Hare Crafts", "Whiteharecrafts@gmail.com", "White Hare Crafts", "Dumfries", "your independent gift shop at 19 Bank Street, Dumfries", "Winkels", "UK", ""),
    ("Dumfries Farmers' Market", "dfsfarmersmarket@gmail.com", "Dumfries Farmers' Market", "Dumfries", "your farmers' market at the Railway Station, Dumfries", "Winkels", "UK", ""),
    ("S. Waind & Sons Ltd", "Thewainds@btinternet.com", "S. Waind & Sons", "Kirkbymoorside", "your 5th generation butchers at 2 Piercy End, Kirkbymoorside", "Winkels", "UK", "01751 431245"),
    ("Home Decorating Centre", "homedecoratingcentre@gmail.com", "Home Decorating Centre", "Kirkbymoorside", "your home decorating showroom at 5 Market Place, Kirkbymoorside", "Winkels", "UK", "01751 431187"),
    ("Palfrey & Hall", "hello@palfreyandhall.co.uk", "Palfrey & Hall", "Debenham, Suffolk", "your butcher shop on the High Street, Debenham", "Winkels", "UK", "01728 861113"),
    ("Robbins Flowers", "robbinsbespokeflowers@gmail.com", "Robbins Flowers", "Debenham, Suffolk", "your florist at 6 High Street, Debenham (IP14 6QJ)", "Winkels", "UK", "01728 860190"),
    ("A. Teasdale Family Butchers", "ateasdalebutchers@gmail.com", "A. Teasdale Family Butchers", "Hartlepool", "your butcher shop at Unit 5, Brierton Lane, Hartlepool", "Winkels", "UK", "07887 583892"),
    ("J G Jones Butchers", "j.jones7071@hotmail.com", "J G Jones Butchers", "Hartlepool", "your butcher shop at 4 Wiltshire Way, Hartlepool", "Winkels", "UK", "01429 866778"),
    ("Fruit Fayre", "Krfinn@icloud.com", "Fruit Fayre", "Hartlepool", "your greengrocer at 145 Oxford Rd, Hartlepool", "Winkels", "UK", "01429 233919"),
    ("Iboski African Shop", "iboskiafricanshop@gmail.com", "Iboski African Shop", "Hartlepool", "your African food shop at 113 Raby Rd, Hartlepool", "Winkels", "UK", "07438 687597"),
    ("Makola and Beyond Ltd", "makolaandbeyond@gmail.com", "Makola and Beyond", "Hartlepool", "your African and Caribbean food shop at 122 Stockton Rd, Hartlepool", "Winkels", "UK", "07944 621694"),

    # --- Vijfde zoekronde: CAMRA-pubs (UK) ---
    ("New Plough", "thenewplough@gmail.com", "New Plough", "Sturton By Stow", "your family-run village pub at 2 Till Bridge Lane, Sturton By Stow (LN1 2BP)", "Cafés & horeca", "UK", "01427 787234"),
    ("Plough", "ploughshenstone@yahoo.co.uk", "Plough", "Shenstone", "your traditional village pub at Shenstone Village, Shenstone (DY10 4DL)", "Cafés & horeca", "UK", "01562 777340"),
    ("Carpenters Arms", "carpenters.arms@outlook.com", "Carpenters Arms", "Coldred", "your historic 18th-century pub at The Green, Coldred (CT15 5AJ)", "Cafés & horeca", "UK", "01304 830190"),
    ("Grapes Inn", "thegrapesinngoosnargh@gmail.com", "Grapes Inn", "Goosnargh", "your historic village pub at Mill Lane, Goosnargh (PR3 2BJ)", "Cafés & horeca", "UK", "01772 973980"),
    ("Swan Hotel", "swanbrewood@hotmail.com", "Swan Hotel", "Brewood", "your traditional coaching inn at 15 Market Place, Brewood (ST19 9BS)", "Cafés & horeca", "UK", "01902 850330"),
    ("Manvers Arms", "themanversarmscotgrave@gmail.com", "Manvers Arms", "Cotgrave", "your large village pub at The Cross, Cotgrave (NG12 3HS)", "Cafés & horeca", "UK", "0115 989 3049"),
    ("Six Bells", "sixbellsfelsham@gmail.com", "Six Bells", "Felsham", "your village pub opposite the church at Church Rd, Felsham (IP30 0PJ)", "Cafés & horeca", "UK", "01449 258216"),
    ("Windmill", "windmillpubewshot@gmail.com", "Windmill", "Ewshot", "your village pub with a real fire at Church Lane, Ewshot (GU10 5BJ)", "Cafés & horeca", "UK", "01252 850439"),

    # --- Vijfde zoekronde: Norfolk, Cambridgeshire, West Sussex (UK) ---
    ("Amy's Sweet Shop", "amyssweetshop@gmail.com", "Amy's Sweet Shop", "Cromer, Norfolk", "your sweet shop at 11b West St, Cromer (NR27 9HZ)", "Bakkerijen & zoet", "UK", "01263 511418"),
    ("Penney's Flowers & Craft Centre", "penneysflowersandcrafts@gmail.com", "Penney's Flowers & Craft Centre", "Hoveton, Norfolk", "your flowers and craft centre at Wroxham Barns, Hoveton", "Winkels", "UK", "07789 863555"),
    ("Mindful Atelier", "mindfulatelier@gmail.com", "Mindful Atelier", "Holt, Norfolk", "your handmade craft studio at 3 Pound House, Market Place, Holt (NR25 6BW)", "Winkels", "UK", "07522 800011"),
    ("Miss Madeleines Giftware Emporium", "missmadeleines@icloud.com", "Miss Madeleines Giftware Emporium", "Sheringham, Norfolk", "your giftware shop at 32 Station Road, Sheringham (NR26 8RF)", "Winkels", "UK", "01263 821990"),
    ("Hindon Village Stores", "hindonvillagestores@gmail.com", "Hindon Village Stores", "Hindon, West Sussex", "your community village shop at High St, Hindon (SP3 6DJ)", "Winkels", "UK", "01747 820366"),
    ("Blades and Spades", "glenchesterton@gmail.com", "Blades and Spades", "Ely, Cambridgeshire", "your handyman service based in Ely", "Trades & diensten", "UK", "07792 934686"),
    ("Tangled – Hair by Laura", "tangledlor@gmail.com", "Tangled – Hair by Laura", "Willingham, Cambridgeshire", "your hair salon based in Willingham", "Kappers & schoonheid", "UK", "07784 835239"),

    # --- Vijfde zoekronde: Templemore, Co. Tipperary (Ierland) ---
    ("Liz's Café and Bakery", "lizscafetemplemore@gmail.com", "Liz's Café and Bakery", "Templemore, Co. Tipperary", "your café and bakery in Templemore", "Cafés & horeca", "Ierland", "0504 56654"),
    ("One19 Coffee Shop", "one19coffee@gmail.com", "One19 Coffee Shop", "Templemore, Co. Tipperary", "your coffee shop in Templemore", "Cafés & horeca", "Ierland", ""),
    ("Foley's Indian Cuisine", "foleysindiancuisine@gmail.com", "Foley's Indian Cuisine", "Templemore, Co. Tipperary", "your Indian cuisine in Templemore", "Cafés & horeca", "Ierland", "0504 32796"),
    ("Tasty Bites", "tastybitestemplemore@gmail.com", "Tasty Bites", "Templemore, Co. Tipperary", "your takeaway and restaurant in Templemore", "Cafés & horeca", "Ierland", "089 232 6678"),
    ("Nino's Takeaway Cafe", "susaniannelli409@gmail.com", "Nino's Takeaway Cafe", "Templemore, Co. Tipperary", "your takeaway cafe in Templemore", "Cafés & horeca", "Ierland", "089 277 6357"),
    ("Peter's Fruit & Veg", "peterstemplemore@yahoo.ie", "Peter's Fruit & Veg", "Templemore, Co. Tipperary", "your fruit and veg shop in Templemore", "Winkels", "Ierland", "0504 32023"),
    ("Zina's Cakes", "zinakelly@hotmail.com", "Zina's Cakes", "Templemore, Co. Tipperary", "your cakes business in Templemore", "Bakkerijen & zoet", "Ierland", "085 151 0475"),
    ("The Hair and Beauty Suite", "catherineryan1@live.ie", "The Hair and Beauty Suite", "Templemore, Co. Tipperary", "your hair and beauty salon in Templemore", "Kappers & schoonheid", "Ierland", "0504 68910"),

    # --- Vijfde zoekronde: Manorhamilton, Kinlough, Dromahair (Ierland) ---
    ("Seamus Keenan", "joannekeenan72@gmail.com", "Seamus Keenan", "Manorhamilton, Co. Leitrim", "your butcher in Manorhamilton", "Winkels", "Ierland", "087 217 9780"),
    ("Thornton Butchers", "babethornton@gmail.com", "Thornton Butchers", "Manorhamilton, Co. Leitrim", "your butcher shop in Manorhamilton", "Winkels", "Ierland", "071 985 5239"),
    ("The Courthouse", "thcourthouserest@eircom.net", "The Courthouse", "Kinlough, Co. Leitrim", "your restaurant in Kinlough", "Cafés & horeca", "Ierland", "071 984 2391"),
    ("Riverbank", "johnkelly17@live.ie", "Riverbank", "Dromahair, Co. Leitrim", "your restaurant in Dromahair", "Cafés & horeca", "Ierland", "071 916 4934"),
    ("Manorhamilton Mart", "mhls@eircom.net", "Manorhamilton Mart", "Manorhamilton, Co. Leitrim", "your mart in Manorhamilton", "Winkels", "Ierland", "087 239 5189"),

    # --- Vijfde zoekronde: Myddfai, Llangadog (Wales, onderdeel van UK) ---
    ("Greyhound", "lewisandfoster@hotmail.co.uk", "Greyhound", "Myddfai, Carmarthenshire", "your bar in Myddfai", "Cafés & horeca", "UK", "07727 682295"),

    # --- Vijfde zoekronde: Handcross en Crawley, West Sussex (UK) ---
    ("Handcross Village Butchers", "info@handcrossbutchers.co.uk", "Handcross Village Butchers", "Handcross, West Sussex", "your butcher shop at High Street, Handcross (RH17 6BN)", "Winkels", "UK", "01444 400396"),
    ("Chit Chat Français", "odilelord@hotmail.com", "Chit Chat Français", "Crawley, West Sussex", "your French conversation café for intermediate and advanced students", "Cafés & horeca", "UK", ""),
    ("Style and Serenity", "styleandserenity@gmail.com", "Style and Serenity", "Crawley, West Sussex", "your styling and wellbeing business in Crawley", "Overig", "UK", "07824 447152 / 01293 524817"),

    # --- Vijfde zoekronde: Crawley Online Directory (UK) ---
    ("Nash Landscaping", "nashlandscaping@hotmail.co.uk", "Nash Landscaping", "Crawley, West Sussex", "your landscaping business in Crawley", "Trades & diensten", "UK", ""),
    ("Cuti-Calls", "michelle.brackpool@live.com", "Cuti-Calls", "Crawley, West Sussex", "your call and contact service in Crawley", "Overig", "UK", "01293 883650 / 07717 311019"),
    ("Crombie and Sadler", "crombieandsadler@googlemail.com", "Crombie and Sadler", "Crawley, West Sussex", "your services at 14 Brighton Road, Southgate, Crawley", "Overig", "UK", "01293 527206"),
    ("Clean Cut Canines", "cleancutcanines@gmail.com", "Clean Cut Canines", "Crawley, West Sussex", "your dog grooming business at Enfield Road, Broadfield, Crawley", "Schoonheid & verzorging", "UK", "07583 410068"),
    ("The Will Writing Group", "kelly@willwritinggroup.co.uk", "The Will Writing Group", "Crawley, West Sussex", "your will writing service at Thorncroft House, Cross Lane, Smallfield, Surrey", "Overig", "UK", "0845 3270715"),
    ("T R Decorating", "tony.rothwell@live.co.uk", "T R Decorating", "Crawley, West Sussex", "your decorating business in Crawley", "Trades & diensten", "UK", "07413 575577 / 01293 971391"),
    ("SPW Wealth Protection Services", "spwwealthprotection@gmail.com", "SPW Wealth Protection Services", "Crawley, West Sussex", "your wealth protection service in Crawley", "Overig", "UK", "07986 324316"),

    # --- Vijfde zoekronde: meer Crawley Online Directory (UK) ---
    ("Georgielocks Irish Dance Shop", "carrie@georgielocksirishdanceshop.com", "Georgielocks Irish Dance Shop", "Crawley, West Sussex", "your Irish dance shop at 6 Gossops Parade, Crawley", "Overig", "UK", "01293 552109"),
    ("O'Brien School of Irish Dancing", "obrien_irishdancing@hotmail.co.uk", "O'Brien School of Irish Dancing", "Crawley, West Sussex", "your Irish dancing school at Emerald Club, Southgate Playing Fields, Crawley", "Overig", "UK", "07793 444770"),
    ("Jackie Ray Automatic Driving Lessons", "jackie.ray@btinternet.com", "Jackie Ray Automatic Driving Lessons", "Crawley, West Sussex", "your driving lessons in Crawley", "Overig", "UK", "07876 807775"),
    ("Graham West Driver Training", "grahamrwest@outlook.com", "Graham West Driver Training", "Crawley, West Sussex", "your driver training business in Crawley", "Overig", "UK", "07511 958834"),
    ("Total Clearance", "waynebeale@ymail.com", "Total Clearance", "East Grinstead, West Sussex", "your clearance business at 17b Station Road, East Grinstead (RH19 1DJ)", "Overig", "UK", "07951 700345"),
    ("Lux Beauty Clinic", "luxbeautyclinic@icloud.com", "Lux Beauty Clinic", "Crawley, West Sussex", "your beauty and aesthetic clinic at 14a Springfield Road, Southgate, Crawley", "Kappers & schoonheid", "UK", "07470 218345"),

    # --- Vijfde zoekronde: wellness/praktijkonderdelen (UK) ---
    ("Niki Headlam", "headlamfamily@mac.com", "Niki Headlam", "Crawley, West Sussex", "your nail, wax, reflexology and Reiki services in Crawley", "Schoonheid & verzorging", "UK", "07976 308 795"),
    ("Ewan Clayton", "ewanclayton@btinternet.com", "Ewan Clayton", "Brighton, UK", "your somatic bodywork services in Brighton", "Schoonheid & verzorging", "UK", "+44 (0)1273 321 465"),

    # --- Vijfde zoekronde: meer Crawley Online Directory (UK) ---
    ("Donna Fowler Counselling and Psychotherapy", "dfowlercounselling@hotmail.com", "Donna Fowler Counselling and Psychotherapy", "Crawley, West Sussex", "your counselling and psychotherapy services in Crawley", "Schoonheid & verzorging", "UK", "07724 875 596"),
    ("Sussex Mobile Massage", "sussexmobilemassage@gmail.com", "Sussex Mobile Massage", "Crawley, West Sussex", "your massage services in Pound Hill / Three Bridges, Crawley", "Schoonheid & verzorging", "UK", "07949 224128"),
    ("Heart and Sole Foot Clinic", "heartandsolefootclinic@gmail.com", "Heart and Sole Foot Clinic", "Crawley, West Sussex", "your foot care services in Crawley", "Schoonheid & verzorging", "UK", "07503 127201"),
    ("Bello Beau Beauty", "info@bellobeaubeauty.co.uk", "Bello Beau Beauty", "Crawley, West Sussex", "your beauty treatments at K2 Leisure Centre, Pease Pottage Hill, Crawley", "Kappers & schoonheid", "UK", "07971 270123"),

    # --- Vijfde zoekronde: meer Crawley Online Directory (UK) ---
    ("Diane Holman Counselling Service", "dianejaneholman@live.co.uk", "Diane Holman Counselling Service", "Billingshurst, West Sussex", "your counselling and psychotherapy services in Billingshurst", "Schoonheid & verzorging", "UK", "01403 786347"),

    # --- Vijfde zoekronde: Just Billingshurst (UK) ---
    ("Time For You Horsham", "horsham@uk.timeforyou.cleaning", "Time For You Horsham", "Horsham / Billingshurst area, West Sussex", "your domestic cleaning service in the Horsham and Billingshurst area", "Trades & diensten", "UK", "01403 371565"),
    ("Blades Hair and Beauty", "blades.hair.beauty@btconnect.com", "Blades Hair and Beauty", "Broadfield, Crawley, West Sussex", "your hair and beauty salon at 36 Broadfield Barton, Crawley (RH11 9BA)", "Kappers & schoonheid", "UK", "01293 523473"),
    ("Jade's Chemist", "jsp58uk@aol.com", "Jade's Chemist", "Northgate, Crawley, West Sussex", "your pharmacy at 19 The Parade, Northgate, Crawley (RH10 8DT)", "Winkels", "UK", "01293 526994"),
    ("Lethal Auto Design", "lethalad@hotmail.com", "Lethal Auto Design", "Broadfield, Crawley, West Sussex", "your auto body and customisation shop at 3 Pelham Place, Broadfield, Crawley (RH11 9SH)", "Trades & diensten", "UK", "01293 427407 / 01293 427408"),
    ("Man and Van Crawley Services", "manandvancrawley@hotmail.com", "Man and Van Crawley Services", "Crawley, West Sussex", "your removals, clearance and cleaning services at 8 Titmus Drive, Crawley (RH10 5EU)", "Trades & diensten", "UK", "07376 969138"),
    ("Clean Cut Gardening Services", "clean.cut1995@hotmail.co.uk", "Clean Cut Gardening Services", "Pease Pottage / Crawley, West Sussex", "your gardening and landscaping services in the Crawley area", "Trades & diensten", "UK", "07850 526114 / 01293 532544"),
    ("Amy's Nails Crawley", "amysnails@hotmail.co.uk", "Amy's Nails Crawley", "Crawley, West Sussex", "your nail salon at 33 Lingfield Drive, Crawley (RH10 7XQ)", "Schoonheid & verzorging", "UK", "07889 718358"),
    ("Caroline Diviney Mobile Hair", "cdsmobilehairdressing@gmail.com", "Caroline Diviney Mobile Hair", "Gort, Co. Galway", "your mobile hairdressing service in Gort, Co. Galway", "Kappers & schoonheid", "Ierland", "(085)1586391"),
    ("Hair From Home - Denise Mooney", "denisemooney90@gmail.com", "Hair From Home - Denise Mooney", "Drumconrath, Co. Meath", "your in-salon and mobile hairdressing business in Drumconrath, Co. Meath", "Kappers & schoonheid", "Ierland", "+353 87 784 3241"),
    ("Kingdom Gardening", "seanmachillicuddy@hotmail.com", "Kingdom Gardening", "Killarney, Co. Kerry", "your gardening service in Ballycasheen, Killarney, Co. Kerry", "Trades & diensten", "Ierland", "(087)4642180"),
    ("Moran Gerard", "gerardmoran100@gmail.com", "Moran Gerard", "Ballynacally, Co. Clare", "your gardening and landscaping service in Ballynacally, Co. Clare", "Trades & diensten", "Ierland", "(086)6022626"),
    ("Marc Landscapes", "marclandscapes@hotmail.com", "Marc Landscapes", "Clondalkin, Co. Dublin", "your paving and landscaping business in Clondalkin, Co. Dublin", "Trades & diensten", "Ierland", "(086)3803968"),
    ("Pampered Paws Mobile Dog Grooming by Leeza", "leezaf9029@gmail.com", "Pampered Paws Mobile Dog Grooming by Leeza", "Portlaoise, Co. Laois", "your mobile dog grooming service in Portlaoise, Co. Laois", "Schoonheid & verzorging", "Ierland", "(086) 366 5102"),
    ("Mobile Dog Grooming Cork", "mobiledoggroomercork@gmail.com", "Mobile Dog Grooming Cork", "Cork City & County, Cork", "your mobile dog grooming service covering Cork city and county", "Schoonheid & verzorging", "Ierland", "(087)9641115"),
    ("Style4Paws", "s4pgrooming@gmail.com", "Style4Paws", "Knocknacarra, Salthill, Co. Galway", "your dog grooming service in Knocknacarra, Salthill, Co. Galway", "Schoonheid & verzorging", "Ierland", "(089) 940 534 9"),
    ("Mirror Finish Mobile Car Valeting", "mirrorfinishprovaleting@gmail.com", "Mirror Finish Mobile Car Valeting", "Bristol", "your mobile car valeting service in Bristol and the surrounding areas", "Trades & diensten", "UK", "+44 7858 240090"),
    ("MJM Professional Car Valeting", "mjmprofessionalcarvaleting@duck.com", "MJM Professional Car Valeting", "Waterlooville, Hampshire", "your mobile car valeting and detailing service in Waterlooville, Hampshire", "Trades & diensten", "UK", "+44 7904 622862"),
    ("AB Mobile Valeting & Detailing", "abmobilevaleting@gmail.com", "AB Mobile Valeting & Detailing", "Great Barr, Birmingham", "your mobile valeting and detailing service in Great Barr, Birmingham and the West Midlands", "Trades & diensten", "UK", "+44 7874 297648"),
    ("Monkman Mobile Valeting", "monkmanvaleting@gmail.com", "Monkman Mobile Valeting", "Belfast, Northern Ireland", "your mobile car valeting service across Belfast and surrounding areas", "Trades & diensten", "UK", "+44 7493 849681"),

    # --- Vijfde zoekronde: muziekleren (Tring Together directory, UK) ---
    ("Stella Woodman", "Stella.woodman@btinternet.com", "Stella Woodman", "Tring, Hertfordshire", "your singing teacher services in Tring", "Overig", "UK", "07718788120"),
    ("Jane Glover", "jane_glover@rocketmail.com", "Jane Glover", "Tring, Hertfordshire", "your piano teacher services in Tring", "Overig", "UK", ""),
    ("Lesley Vincent", "lesley_vincent@yahoo.com", "Lesley Vincent", "Tring, Hertfordshire", "your piano, double bass and cello teacher services in Tring", "Overig", "UK", "07931927750"),
    ("Penny Harrison", "penny.harrison@waitrose.com", "Penny Harrison", "Tring, Hertfordshire", "your piano and percussion teacher services in Tring", "Overig", "UK", ""),
    ("Helen Godbolt", "helengodbolt@hotmail.com", "Helen Godbolt", "Tring, Hertfordshire", "your cello and piano teacher services in Tring", "Overig", "UK", "07947 007976"),
    ("Sarah James", "sarahjameswoodwind@hotmail.com", "Sarah James", "Tring, Hertfordshire", "your saxophone teacher services in Tring", "Overig", "UK", "07941 666790"),
    ("Patrick Garrett", "g.wgarrett3@ntworld.com", "Patrick Garrett", "Tring, Hertfordshire", "your oboe and cor anglais teacher services in Tring", "Overig", "UK", ""),
    ("Jo Eccles", "jo.eccles1@btinternet.com", "Jo Eccles", "Tring, Hertfordshire", "your flute and piano teacher services in Tring", "Overig", "UK", ""),
    ("Penny Bradshaw", "pennyabradshaw@googlemail.com", "Penny Bradshaw", "Tring, Hertfordshire", "your cello and piano teacher services in Tring", "Overig", "UK", ""),
    ("Gillian Brightwell", "Gillianbrightwell@gmail.com", "Gillian Brightwell", "Tring, Hertfordshire", "your violin teacher services in Tring", "Overig", "UK", "07759 323262"),
]

# ---------------------------------------------------------------------------
# 3. Bedrijven ZONDER e-mail (alleen telefoon) — bij te houden lijst
# ---------------------------------------------------------------------------
PHONE_ONLY = [
    # België
    ("L'Atelier de Frédéric.H", "Anderlecht, België", "+32 2 520 78 40", "Kapper", "België"),
    ("Coiffure Nizar Kapsalon", "Rue d'Aumale 112, Anderlecht", "+32 487 27 66 67", "Kapper", "België"),
    ("Coiffure Tetik", "Rue Wayez 15, Anderlecht", "+32 487 18 59 01", "Kapper", "België"),
    ("Coiffeur King Brussels", "Rue Saint-Guidon 116, Anderlecht", "+32 489 85 50 79", "Kapper", "België"),
    # UK
    ("Haven Electrical Services", "Crawley Down", "01342 713231 / 07724 588459", "Elektricien", "UK"),
    ("Red Van Plumbing", "Shotesham / Brooke", "01493 780246 / 07955 524969", "Loodgieter", "UK"),
    ("For the Love of Nails", "Puddletown", "07900 595692", "Nagelstudio", "UK"),
    ("House of Nails", "Puddletown", "07927 932270", "Nagelstudio", "UK"),
    ("Alex Ford Property Maintenance", "Puddletown", "07882 897233", "Klusman", "UK"),
    ("MJO Plumbing and Maintenance", "Londen / Essex", "07738 471733", "Loodgieter", "UK"),
    ("Eddie Adaiton AF Decorations", "Willesden Green, Londen", "07956 849211", "Klusman", "UK"),
    ("M.O'R Heating Ltd", "Queens Park, Londen", "07823 882777", "Verwarming", "UK"),
    ("Andy Wright Plumbing", "Queens Park, Londen", "07951 159303", "Loodgieter", "UK"),
    ("Ken Graham Plumbing", "Dartmouth Road, Londen", "07903 921414", "Loodgieter", "UK"),
    ("Off The High Street Hairdressing", "Chapmanslade", "07740 799341", "Kapper", "UK"),
    ("Sharon's Foot Clinic", "Corsley", "01373 836734 / 07728 200402", "Voetverzorging", "UK"),
    ("Jerry Rayner Boiler Maintenance", "Corsley", "01985 841461 / 07775 755981", "Verwarming", "UK"),
    ("John E S Jones & Son Ltd", "Corsley", "01373 832600 / 07795 177920", "Bouw", "UK"),
    ("J M Electrics", "Newton Abbot, Devon", "jm.electrics@live.co.uk ontbreekt → alleen adres", "Elektricien", "UK"),
    ("Mr B's / Waterston Farm Shop", "Puddletown", "geen telefoon gepubliceerd", "Boerderijwinkel", "UK"),
    ("Hill Barn Farm", "Tolpuddle", "via Facebook", "Boerderij", "UK"),
    ("Tewin Stores", "Tewin", "01438 717929", "Dorpswinkel", "UK"),
    ("Hannah Baxendate Hair", "Wingrave", "07375 405033", "Kapper", "UK"),
    ("Lou lashes and spray tan", "Wingrave", "07885 655819", "Schoonheid", "UK"),
    ("Nails by Laura", "Wingrave", "07428 704464", "Nagelstudio", "UK"),
    ("Rachel Gee Hair Studio", "Wingrave", "07949 764259", "Kapper", "UK"),
    ("Hair by Sarah Jane", "Wingrave", "07766 335628", "Kapper", "UK"),
    ("Hair for You", "Wingrave", "07979 845816", "Kapper", "UK"),
    ("Neil of Wingrave", "Wingrave", "01296 681509", "Kapper", "UK"),
    ("Claire Roberts Hair", "Wingrave", "07944 131215", "Kapper", "UK"),
    ("Chris Dowell Handyman", "Wingrave", "01296 681109", "Klusman", "UK"),
    ("Michael Jenkins", "Wingrave", "07584 130436", "Bouw", "UK"),
    ("R.G. Lamont Brickwork", "Wingrave", "07779 687450", "Metselwerk", "UK"),
    ("R J O'Connell", "Wingrave", "07855 236726", "Bouw", "UK"),
    ("Ray Gurney Decorating", "Wingrave", "07771 557310", "Schilder", "UK"),
    ("Wingrave Post Office Stores", "Wingrave", "01296 708509", "Dorpswinkel", "UK"),
    ("Turners of Shipston", "Shipston on Stour", "01608 661545", "Groenteboer/visboer", "UK"),
    ("London House (Antiques & Gifts)", "Shipston on Stour", "07473 084713", "Winkel", "UK"),
    ("May's Greengrocers", "Corsham", "01249 712941", "Groenteboer", "UK"),
    ("Tongs Takeaways", "Corsham", "geen telefoon gepubliceerd", "Afhaal", "UK"),
    ("The Codmother", "Corsham", "geen telefoon gepubliceerd", "Afhaal", "UK"),
    ("Hong Kong House", "Corsham", "geen telefoon gepubliceerd", "Afhaal", "UK"),
    ("Jaipur Takeaway", "Corsham", "01249 701000", "Afhaal", "UK"),
    ("Caffi Bach", "Cemaes, Anglesey", "geen telefoon gepubliceerd", "Strandcafé", "UK"),
    ("Tracey Jane's Hair Salon", "Cemaes, Anglesey", "01407 711345", "Kapper", "UK"),
    ("Bits and Pieces", "Cemaes, Anglesey", "07375 383843", "Charity shop", "UK"),
    ("Hair by G", "Deganwy", "07747 160064", "Kapper", "UK"),
    ("The Tea Station", "Deganwy", "01492 584844", "Theehuis", "UK"),
    ("Sue's Beach Hut", "Deganwy", "geen telefoon gepubliceerd", "Café", "UK"),
    ("Caffè Delle Stelle", "Greystones", "01 287 1964", "Café", "Ierland"),
    ("Doreen's Cafe (telefoon)", "Pudsey", "07494 690339", "Café", "UK"),
    ("Coffee House Chatham", "Chatham", "01634 842946", "Café", "UK"),
    ("Little Larder", "Bromley", "020 8313 9891", "Café", "UK"),
    ("Pungleperry's", "Sheringham", "geen telefoon gepubliceerd", "Coffee shop", "UK"),
    ("Rendezvous Cafe", "Ramsey", "geen telefoon gepubliceerd", "Café", "UK"),
    ("Madeira Fish Shop", "Ramsey", "geen telefoon gepubliceerd", "Afhaal", "UK"),
    ("Salon D Hair Design", "Ramsey", "geen telefoon gepubliceerd", "Kapper", "UK"),
    ("Barnetts Hair Company", "Ramsey", "geen telefoon gepubliceerd", "Kapper", "UK"),
    ("Headlines Hairdressers", "Ramsey", "geen telefoon gepubliceerd", "Kapper", "UK"),
    ("The High Street Barber", "Ramsey", "geen telefoon gepubliceerd", "Kapper", "UK"),
    ("The Beauty Shed", "Ramsey St Mary's", "geen telefoon gepubliceerd", "Schoonheid", "UK"),
    ("Sunny Paradise Tanning Studio", "Ramsey", "geen telefoon gepubliceerd", "Schoonheid", "UK"),
    ("Dizzy's Barber Shop", "Ramsey", "geen telefoon gepubliceerd", "Kapper", "UK"),
    ("Kleanco Dry Cleaners", "Ramsey", "geen telefoon gepubliceerd", "Stomerij", "UK"),
    ("Crafty Ideas Gift Shop", "Ramsey", "geen telefoon gepubliceerd", "Winkel", "UK"),
    ("Sophie's Convenience Store", "Ramsey", "geen telefoon gepubliceerd", "Winkel", "UK"),
    ("Ramsey Paint Co", "Ramsey", "geen telefoon gepubliceerd", "Winkel", "UK"),
    ("Ramsey Nails", "Ramsey", "geen telefoon gepubliceerd", "Nagelstudio", "UK"),
    ("The Salon (Ramsey)", "Ramsey", "geen telefoon gepubliceerd", "Schoonheid", "UK"),
    ("Honeymans of Bowburn", "Bowburn", "+44 7766 201072", "Vegan restaurant", "UK"),
    ("Auchencairn Shop", "Auchencairn", "+44 1556 640055", "Dorpswinkel", "UK"),
    ("Charter Alley Village Store & Cafe", "Charter Alley", "+44 1256 363922", "Winkel/café", "UK"),
    ("No.91 Coffee House", "91 Victoria Rd", "geen telefoon gepubliceerd", "Café", "UK"),
    ("The Red Red Robin", "33 Allardice St", "geen telefoon gepubliceerd", "Sandwichbar", "UK"),
    ("Contour Cafe", "47 The Grn", "geen telefoon gepubliceerd", "Café", "UK"),
    ("Mulkanwan", "144 Nelson St, Kinning Park", "geen telefoon gepubliceerd", "Café", "UK"),
    ("The Stores Cornwall", "1 Fore St, Kingsand", "geen telefoon gepubliceerd", "Coffee shop", "UK"),
    ("The Pike Deli", "Clonakilty", "+353 86 454 6315", "Deli", "Ierland"),
    ("Mary's Hair Salon", "Manorhamilton", "071 985 5166", "Kapper", "Ierland"),
    ("New Image (Manorhamilton)", "Manorhamilton", "071 985 6002", "Kapper", "Ierland"),
    ("Zig Zag", "Manorhamilton", "087 251 7439", "Kapper", "Ierland"),
    ("Claudio's Café", "Kinlough", "071 984 3840", "Café", "Ierland"),
    ("Little Bean Cafe", "Manorhamilton", "071 984 0002", "Café", "Ierland"),
    # Derde zoekronde
    ("Sharon's Hair & Nails", "Delabole, Cornwall", "07960 612362", "Kapper", "UK"),
    ("Shona Marie's Hair Studio", "Thornton-le-Dale", "01751 476359", "Kapper", "UK"),
    ("Wardill Bros", "Thornton-le-Dale", "01751 474335", "Dorpswinkel", "UK"),
    ("Nisa Local Thornton-le-Dale", "Thornton-le-Dale", "01751 474275", "Winkel", "UK"),
    ("Gray's Emporium", "Thornton-le-Dale", "geen telefoon gepubliceerd", "Winkel", "UK"),
    ("Lavenders Tea Rooms & Gifts", "Thornton-le-Dale", "geen telefoon gepubliceerd", "Theehuis", "UK"),
    ("Baldersons Bakery, Cafe & Tea Garden", "Thornton-le-Dale", "01751 474272", "Bakkerij", "UK"),
    ("Stanley's Pet Store", "Thornton-le-Dale", "geen telefoon gepubliceerd", "Winkel", "UK"),
    ("Munch", "Thornton-le-Dale", "geen telefoon gepubliceerd", "Café", "UK"),
    ("Hilltop Farm Shop & Cafe", "Camelford, Cornwall", "01840 211518", "Boerderijwinkel", "UK"),
    ("The Flower Shop (Sedbergh)", "49 Main Street, Sedbergh", "015396 21605", "Bloemist", "UK"),
    ("The Silver Workshop Gallery", "75 Main Street, Sedbergh", "07772 015160", "Winkel", "UK"),
    ("Mug Story", "73 Main Street, Sedbergh", "geen telefoon gepubliceerd", "Coffee shop", "UK"),
    ("David Mumford Butchers Ltd", "The Green, Culworth", "01295 760212", "Slager", "UK"),
    ("Forge Coffee Shop", "High Street, Culworth", "01295 768356", "Coffee shop", "UK"),
    ("Meg's Farm Shop", "Ipswich Road, Rougham", "01359 9270577", "Boerderijwinkel", "UK"),
    ("Brannock's Bakery", "Dumfries", "07359 251261", "Bakkerij", "UK"),
    ("Glasgow Street Bakery", "21 Glasgow Street, Dumfries", "01387 403349", "Bakkerij", "UK"),
    ("Marchbanks (Castle Street)", "Dumfries", "geen telefoon gepubliceerd", "Bakkerij", "UK"),
    ("Mogerleys", "46 Friars Vennel, Dumfries", "01387 253590", "Slager", "UK"),
    ("J B Houston", "Greenbrae Loaning, Dumfries", "01387 255528", "Slager", "UK"),
    ("Kilnford Farm Shop", "The Glen, Dumfries", "01387 253087", "Boerderijwinkel", "UK"),
    ("Plum Boutique", "166 St. Michael Street, Dumfries", "01387 261296", "Winkel", "UK"),
    ("Night Angel Gifts", "157 Irish Street, Dumfries", "geen telefoon gepubliceerd", "Winkel", "UK"),
    ("Thomas the Baker", "15 Market Place, Kirkbymoorside", "01751 432641", "Bakkerij", "UK"),
    ("Moorside Stores", "21 Market Place, Kirkbymoorside", "01751 432324", "Winkel", "UK"),
    ("Looking Glass", "12 Market Place, Kirkbymoorside", "01751 432985", "Winkel", "UK"),
    ("David Shacklock Books", "27 High Street, Debenham", "01728 861286", "Boekwinkel", "UK"),
    ("Bikeman", "Gracechurch Street, Debenham", "01728 860508", "Fietsenmaker", "UK"),
    ("Tickety Boo Bakery", "136-140 Northgate, Hartlepool", "01429 597680", "Bakkerij", "UK"),
    ("Victoria's Bakery", "408 Catcote Road, Hartlepool", "01429 894418", "Bakkerij", "UK"),
    ("Kev the Butcher's Direct Meats", "Hartlepool", "07544 542454", "Slager", "UK"),
    ("Robert Moore Butcher", "65 King Oswy Dr, Hartlepool", "01429 268641", "Slager", "UK"),
    ("The Chop Shop Butchers", "58A Owton Manor Ln, Hartlepool", "07522 429069", "Slager", "UK"),
    ("M.W. Nowell", "72 Elwick Rd, Hartlepool", "01429 274869", "Slager", "UK"),
    ("Morrell and Sons", "171 York Rd, Hartlepool", "01429 272923", "Slager", "UK"),
    ("The Farm Shop (Hartlepool)", "42 Murray St, Hartlepool", "01429 272209", "Winkel", "UK"),
    ("R King and Sons", "26 Thornton St, Hartlepool", "01429 269805", "Visboer", "UK"),
    ("Spice Bazaar", "1 Murray St, Hartlepool", "07865 590015", "Winkel", "UK"),
    ("Rodzynek", "31-33 Murray St, Hartlepool", "07824 506805", "Winkel", "UK"),
    ("G Watson Fruiterers", "Middleton Grange, Hartlepool", "geen telefoon gepubliceerd", "Groenteboer", "UK"),
    ("Fruit Boy", "414 Catcote Rd, Hartlepool", "01429 891129", "Groenteboer", "UK"),
    # Vijfde zoekronde: telefon-only
    ("Gegyn Fach y Wlad", "Myddfai, Carmarthenshire", "07901 716966", "Caterers", "UK"),
    ("Elinor Thomas", "Llangadog, Carmarthenshire", "07834 485699", "Hair stylist", "UK"),
    ("Daffy's Pub", "Croom, Co. Cork", "087 982 3415", "Pub", "Ierland"),
    ("Purple Rain Hair Salon", "Croom, Co. Cork", "(061) 600 785", "Hair salon", "Ierland"),
    ("Tara Lynch Beauty Salon", "Croom, Co. Cork", "087 7371130", "Hair salon", "Ierland"),
    ("Mary Ryan Hair Salon", "Croom, Co. Cork", "086 8059826", "Hair salon", "Ierland"),
    ("Hairy Babies Dog Grooming", "Croom, Co. Cork", "087 903 0188", "Dog grooming", "Ierland"),
    ("Barry's Butchers", "Croom, Co. Cork", "(061) 397 261", "Butcher", "Ierland"),
    ("Spar in Handcross", "Handcross, West Sussex", "01444 400201", "Winkel/Post Office", "UK"),
]

# ---------------------------------------------------------------------------
# 4. Mailtekst genereren voor nieuwe leads
# ---------------------------------------------------------------------------
def make_body(aanhef, plaats, wat):
    return f"""Hi {aanhef},

I came across {wat} and noticed you don't have a website yet. That means every day, people in {plaats} search Google for what you do — and find your competitors instead of you.

A professional website would let you:
- Show your products, services and prices online, 24/7
- Appear in Google when local customers search for you
- Take enquiries, orders or bookings without answering the phone all day
- Get more real customers from local searches and online orders, without you chasing them all day

I'm Rafael, the developer and owner of veyca.dev. I build fast, mobile-friendly websites for independent businesses — clean design, quick loading, easy to maintain. One-off price, no monthly subscriptions, no hidden fees.

Can I send you a short, no-obligation proposal showing what your site could look like?

Best regards,
Rafael
veyca.dev
https://veyca.dev"""

def build():
    OUT.mkdir(exist_ok=True)
    leads = parse_existing()
    # Duplicaten in de oude dataset eruit (zelfde e-mailadres = 1 lead)
    deduped = []
    seen_existing = set()
    for l in leads:
        key = l["email"].lower()
        if key and key in seen_existing:
            continue
        if key:
            seen_existing.add(key)
        deduped.append(l)
    leads = [l for l in deduped if l["email"].lower() not in ALREADY_VERSEND]
    # Normaliseer categorieën van bestaande leads
    cat_map = {
        "HAARSALONS / KAPPERS": "Kappers & schoonheid",
        "FOOD & DRINK (CAFÉS, TAKEAWAYS, BAKERIES, SHOPS)": "Cafés & horeca",
        "TRADES (ELEKTRIKERS, LOODGIETERS, BOUWDIENSTEN, KLUSMANNEN, SCHILDERS)": "Trades & diensten",
        "HOOFDCATEGORIEËN EN TOON": "Overig",
    }
    # Fijnmazige correctie van de grove oude categorieën
    fix = {
        "Stew 'n' Drew's Ice Cream": "Bakkerijen & zoet",
        "The Harbour (Arts, Crafts and Gallery)": "Winkels",
        "W. Reid Butchers": "Winkels",
        "Harbours Blooms": "Winkels",
        "Dawnies Sweetie Cone Treats": "Bakkerijen & zoet",
        "Mellyn Bakes": "Bakkerijen & zoet",
        "Harvest Wholefoods": "Winkels",
        "Weaver Potatoes": "Winkels",
        "Laura's Kitchen": "Bakkerijen & zoet",
        "Mark Harman Antiques": "Winkels",
        "Jana Twinney Mobile Foot Clinic": "Schoonheid & verzorging",
    }
    for l in leads:
        l["categorie"] = cat_map.get(l["categorie"], l["categorie"])
        l["categorie"] = fix.get(l["naam"], l["categorie"])
        l["telefoon"] = ""
        l["plaats"] = ""
    # Duplicaten op e-mail eruit halen
    seen = {l["email"] for l in leads if l["email"]}
    new = []
    for (naam, email, subject_naam, plaats, wat, cat, land, tel) in NEW_LEADS:
        if email in seen or email.lower() in ALREADY_VERSEND:
            continue
        seen.add(email)
        new.append({
            "nr": 0, "naam": naam, "email": email,
            "onderwerp": f"Website for {subject_naam} — veyca.dev",
            "body": make_body(subject_naam + " team", plaats, wat),
            "categorie": cat, "land": land, "telefoon": tel,
            "plaats": plaats, "bron": "nieuwe zoekronde",
        })
    all_leads = leads + new
    for i, l in enumerate(all_leads, 1):
        l["nr"] = i

    # ---- MAILS.md ----
    lines = []
    lines.append("# veyca.dev — Outreach e-mailconcepten")
    lines.append("")
    lines.append("**STATUS: NIET VERSTUREN.** Alle concepten staan hier ter controle.")
    lines.append("")
    lines.append(f"- Van: `{FROM}`")
    lines.append(f"- CC (elke mail): `{CC}`")
    lines.append("- Taal: Engels (UK + Ierland)")
    lines.append("- Formaat: normale tekst, geen HTML, geen opmaak")
    lines.append(f"- Aantal concepten: **{len(all_leads)}**")
    lines.append(f"- Bedrijven zonder e-mail (alleen telefoon): **{len(PHONE_ONLY)}** → zie `ALLEEN_TELEFOON.md`")
    lines.append("")
    lines.append("## Verkoopstructuur (elke mail)")
    lines.append("")
    lines.append("1. Persoonlijke opening met naam en locatie")
    lines.append("2. Probleem: geen website = klanten mislopen aan concurrenten")
    lines.append("3. Oplossing: veyca.dev bouwt snelle, mobiele websites")
    lines.append("4. Voordelen: online zichtbaar, Google, boekingen/orders, meer echte klanten")
    lines.append("5. Lage-drempel CTA: kort voorstel, geen verplichting")
    lines.append("6. Eenmalige prijs, geen abonnement, geen verborgen kosten")
    lines.append("")
    lines.append("## Inhoudsopgave")
    lines.append("")
    # Groepeer op land → categorie
    order = ["UK", "Ierland"]
    cats = ["Kappers & schoonheid", "Cafés & horeca", "Bakkerijen & zoet",
            "Winkels", "Schoonheid & verzorging", "Trades & diensten", "Overig"]
    for land in order:
        sub = [l for l in all_leads if l["land"] == land]
        if not sub:
            continue
        lines.append(f"### {land} ({len(sub)})")
        lines.append("")
        for cat in cats:
            items = [l for l in sub if l["categorie"] == cat]
            if items:
                lines.append(f"- **{cat}** ({len(items)}): " + ", ".join(f"{l['nr']}. {l['naam']}" for l in items))
        lines.append("")
    lines.append("---")
    lines.append("")

    for land in order:
        sub = [l for l in all_leads if l["land"] == land]
        if not sub:
            continue
        lines.append(f"# {land}")
        lines.append("")
        for cat in cats:
            items = [l for l in sub if l["categorie"] == cat]
            if not items:
                continue
            lines.append(f"## {cat}")
            lines.append("")
            for l in items:
                lines.append(f"### {l['nr']}. {l['naam']}")
                lines.append("")
                lines.append(f"- **Van:** {FROM}")
                lines.append(f"- **Aan:** {l['email']}")
                lines.append(f"- **CC:** {CC}")
                if l.get("telefoon"):
                    lines.append(f"- **Telefoon (ter info, niet gebruiken):** {l['telefoon']}")
                lines.append(f"- **Onderwerp:** {l['onderwerp']}")
                lines.append(f"- **Categorie:** {l['categorie']} · {l['land']}")
                lines.append(f"- **Bron:** {l['bron']}")
                lines.append("")
                lines.append("```text")
                lines.append(l["body"])
                lines.append("```")
                lines.append("")
        lines.append("---")
        lines.append("")
    lines.append(f"**Einde document — {len(all_leads)} concepten — NIETS VERSTUURD.**")
    (OUT / "MAILS.md").write_text("\n".join(lines) + "\n", encoding="utf-8")

    # ---- ALLEEN_TELEFOON.md ----
    p = []
    p.append("# Bedrijven zonder e-mail (alleen telefoonnummer)")
    p.append("")
    p.append("**Deze bedrijven zijn NIET gemaild.** Er is geen openbaar e-mailadres gevonden.")
    p.append("Op verzoek van de gebruiker wordt hier GEEN contact via telefoon opgenomen —")
    p.append("deze lijst wordt enkel bijgehouden als administratie.")
    p.append("")
    p.append(f"Totaal: **{len(PHONE_ONLY)}** bedrijven")
    p.append("")
    p.append("| # | Bedrijf | Plaats / adres | Telefoon | Type | Land |")
    p.append("|---|---------|----------------|----------|------|------|")
    for i, (naam, plaats, tel, typ, land) in enumerate(PHONE_ONLY, 1):
        p.append(f"| {i} | {naam} | {plaats} | {tel} | {typ} | {land} |")
    p.append("")
    p.append("---")
    p.append("")
    p.append("Bronnen: openbare bedrijvengidsen, parish councils, Nextdoor, Fresha, Bizique, Bottin, votrecoiffeur, exa.ai, lokale dorpswebsites.")
    (OUT / "ALLEEN_TELEFOON.md").write_text("\n".join(p) + "\n", encoding="utf-8")

    # ---- leads.csv ----
    with (OUT / "leads.csv").open("w", newline="", encoding="utf-8") as f:
        w = csv.writer(f)
        w.writerow(["nr", "naam", "email", "onderwerp", "categorie", "land", "telefoon", "bron", "status"])
        for l in all_leads:
            w.writerow([l["nr"], l["naam"], l["email"], l["onderwerp"], l["categorie"], l["land"], l.get("telefoon", ""), l["bron"], "CONCEPT - NIET VERSTUURD"])
        for i, (naam, plaats, tel, typ, land) in enumerate(PHONE_ONLY, 1):
            w.writerow(["", naam, "", "", typ, land, tel, "alleen telefoon", "GEEN EMAIL - NIET CONTACTEREN"])

    print(f"Concepten : {len(all_leads)}")

    print(f"Zonder e-mail: {len(PHONE_ONLY)}")
    print(f"Geschreven naar: {OUT}")

if __name__ == "__main__":
    build()