import "./bitlogin-shared-zfPpCngK.js";
import { b as Id, a as le, c as Yc, d as Qc } from "./bitlogin-shared-PTIqjWaJ.js";
import { m as Dd, n as Ld, o as xd, p as Ud, q as Po, t as ti, w as zc, x as $d, y as Bd, z as Fd, A as Ws, u as _e, B as qd, C as Js, E as zr, F as Cn, G as Gd, H as _, I as pe, J as ni, j as we, v as C, K as lt, h as rn, L as _t, M as Xr, k as Pt, f as re, g as de, N as js, O as Qo, r as zo, P as Vd, Q as Wd, l as Jd, T as Hs, U as se, V as Ys, D as Qs, d as zs, i as jd } from "./bitlogin-shared-PoPVOL8o.js";
import { K as Hd, a as Yd, b as ue, D as Xc, c as fr, d as Or, e as Mn, f as Xs, S as Zr, g as eo, h as on, j as Gn, n as to, k as Zs, m as Qd, l as ri, o as zd, q as oi, r as Xd, s as Zd } from "./bitlogin-shared-D2uXMo6V.js";
import { aN as Xn, aO as ey, aP as _n, aQ as Pn, aR as An, aS as et, aT as Xe, aU as Zc, aV as el, aW as In, aX as ea, aY as Tr, aZ as sn, a_ as vt, a$ as no, b0 as Nr, b1 as ty, Y as ny, az as Cr, j as Kn, au as Me, av as V, b2 as ce, _ as jt, b3 as H, A as qt, a1 as Gt, a0 as De, ax as Xo, ay as ie, g as ut, y as Dn, P as ta, h as na, c as tl, b4 as nl, b5 as rl, b6 as ry, b7 as ol, b8 as si, b9 as oy, ba as Ln, bb as wt, bc as xt, bd as ra, be as sy, bf as ay, bg as sl, bh as Mr, bi as iy, bj as cy, bk as ly, bl as uy, bm as al, bn as dy, bo as yy, bp as Ve, bq as Ge, br as yn, bs as fy, D as hy, bt as wy, bu as ai, bv as py, bw as ii, bx as ci, aJ as gy, U as li, z as be, t as ui, by as vy, bz as my, aF as ke, bA as by, bB as ky, bC as Ey, bD as Sy, bE as _y, bF as Py, bG as Ay, bH as Ky, bI as Ry, bJ as Oy, bK as Ty, bL as Ao, bM as Ny, bN as Cy, bO as di, bP as My, bQ as yi, bR as Iy, bS as Dy, bT as Ly, bU as fi, bV as hi, bW as xy, bX as Uy, bY as $y, bZ as By, b_ as Fy, b$ as qy, c0 as Gy, c1 as mn, c2 as Vy, c3 as fn, c4 as Zo, c5 as Wy, c6 as Zn, c7 as Jy, c8 as pt, c9 as hr, ca as jy, cb as es, cc as ts, cd as ns, ce as Hy, cf as Ut, cg as il, ch as rs, ci as wi, a3 as pi, cj as hn, a2 as Yy, ck as gi, cl as Qy, cm as vi, aM as zy, cn as cl, co as Xy, cp as mi, cq as Zy, cr as bi, cs as ef, ct as tf, aq as ki, cu as Ei, cv as Si, cw as _i, cx as Ko, cy as nf, cz as rf, af as of, ag as sf, ac as Pi, cA as af, cB as cf, cC as lf, cD as uf, cE as df, cF as yf, cG as ff, cH as hf, cI as wf, cJ as pf, cK as gf, ae as vf, cL as mf, cM as bf, cN as kf, ar as Ro, a6 as Ef } from "./bitlogin-shared-BFCcnf05.js";
import { n as Sf, a as _f, B as Pf, d as Af } from "./bitlogin-shared-CXbqrlGD.js";
import { W as Kf, f as Rf, w as Of, d as Tf, e as Nf, t as it, k as Cf, r as Te, g as Mf, h as wr, i as If, j as pr, l as Re, m as Df, n as er, o as Lf, p as xf, q as Oo, u as Uf, v as $f, x as Bf } from "./bitlogin-shared-Cv-9n-J_.js";
import { o as Ff, t as ll, u as qf, v as ul, x as dl, n as os, y as Gf, z as Vf, A as Wf, B as yl, Q as ss, C as as, D as fl, E as Jf, F as jf, G as xe, H as Hf, l as Yf, I as Qf, J as is, K as zf, L as Xf, k as Zf, N as Ai, O as Ki, R as Ri, U as eh, V as Oi, W as Rt, m as th, X as Ti, Y as nh } from "./bitlogin-shared-Dqo13Yj8.js";
import { p as tt, P as nt, a as rh, c as hl, D as Ni, b as tr, e as oh, r as To, V as J, f as sh, S as ah, s as ih, F as ch, i as lh, g as uh, h as dh, j as yh, l as fh, m as hh, n as wh, o as ph, q as gh, t as vh } from "./bitlogin-shared-B_cJ-_vd.js";
import { r as Ht, a as mh, P as wl, n as Ci, p as bh, b as kh } from "./bitlogin-shared-2sFNjI4F.js";
import { v as pl, h as Eh, f as Sh } from "./bitlogin-shared-o3LCi0Ku.js";
import { c as Ir, a as Dr, b as _h, d as Ph } from "./bitlogin-shared-fs9gNCGC.js";
import { verifyDLEQProof as Ah, pointFromHex as No, OutputData as Kh, Amount as Mi, deriveKeysetId as Ii, deriveBlindingFactor as Rh, deriveSecret as Oh, blindMessage as Th, createSecretAndBlindingFactorDeriver as Nh } from "./bitlogin-shared-BooorIKj.js";
function b(...e) {
  for (const t of e)
    t && t.fill(0);
}
function oa() {
  const e = globalThis.crypto;
  if (!e || !e.subtle)
    throw new Error("WebCrypto SubtleCrypto is not available in this environment.");
  return e;
}
async function gl(e) {
  if (e.length !== 32)
    throw new Error("AES-256-GCM key must be exactly 32 bytes.");
  return oa().subtle.importKey("raw", e, "AES-GCM", !1, ["encrypt", "decrypt"]);
}
async function vl(e, t, o) {
  const n = Id(), r = await gl(e), s = await oa().subtle.encrypt({ name: "AES-GCM", iv: n, additionalData: o, tagLength: 128 }, r, t);
  return { nonce: n, ciphertext: new Uint8Array(s) };
}
async function ml(e, t, o, n) {
  const r = await gl(e);
  try {
    const s = await oa().subtle.decrypt({ name: "AES-GCM", iv: t, additionalData: n, tagLength: 128 }, r, o);
    return new Uint8Array(s);
  } catch {
    throw new Error("AES-256-GCM authentication failed: capsule is corrupted, tampered, or the wrong key was used.");
  }
}
const bl = `abandon
ability
able
about
above
absent
absorb
abstract
absurd
abuse
access
accident
account
accuse
achieve
acid
acoustic
acquire
across
act
action
actor
actress
actual
adapt
add
addict
address
adjust
admit
adult
advance
advice
aerobic
affair
afford
afraid
again
age
agent
agree
ahead
aim
air
airport
aisle
alarm
album
alcohol
alert
alien
all
alley
allow
almost
alone
alpha
already
also
alter
always
amateur
amazing
among
amount
amused
analyst
anchor
ancient
anger
angle
angry
animal
ankle
announce
annual
another
answer
antenna
antique
anxiety
any
apart
apology
appear
apple
approve
april
arch
arctic
area
arena
argue
arm
armed
armor
army
around
arrange
arrest
arrive
arrow
art
artefact
artist
artwork
ask
aspect
assault
asset
assist
assume
asthma
athlete
atom
attack
attend
attitude
attract
auction
audit
august
aunt
author
auto
autumn
average
avocado
avoid
awake
aware
away
awesome
awful
awkward
axis
baby
bachelor
bacon
badge
bag
balance
balcony
ball
bamboo
banana
banner
bar
barely
bargain
barrel
base
basic
basket
battle
beach
bean
beauty
because
become
beef
before
begin
behave
behind
believe
below
belt
bench
benefit
best
betray
better
between
beyond
bicycle
bid
bike
bind
biology
bird
birth
bitter
black
blade
blame
blanket
blast
bleak
bless
blind
blood
blossom
blouse
blue
blur
blush
board
boat
body
boil
bomb
bone
bonus
book
boost
border
boring
borrow
boss
bottom
bounce
box
boy
bracket
brain
brand
brass
brave
bread
breeze
brick
bridge
brief
bright
bring
brisk
broccoli
broken
bronze
broom
brother
brown
brush
bubble
buddy
budget
buffalo
build
bulb
bulk
bullet
bundle
bunker
burden
burger
burst
bus
business
busy
butter
buyer
buzz
cabbage
cabin
cable
cactus
cage
cake
call
calm
camera
camp
can
canal
cancel
candy
cannon
canoe
canvas
canyon
capable
capital
captain
car
carbon
card
cargo
carpet
carry
cart
case
cash
casino
castle
casual
cat
catalog
catch
category
cattle
caught
cause
caution
cave
ceiling
celery
cement
census
century
cereal
certain
chair
chalk
champion
change
chaos
chapter
charge
chase
chat
cheap
check
cheese
chef
cherry
chest
chicken
chief
child
chimney
choice
choose
chronic
chuckle
chunk
churn
cigar
cinnamon
circle
citizen
city
civil
claim
clap
clarify
claw
clay
clean
clerk
clever
click
client
cliff
climb
clinic
clip
clock
clog
close
cloth
cloud
clown
club
clump
cluster
clutch
coach
coast
coconut
code
coffee
coil
coin
collect
color
column
combine
come
comfort
comic
common
company
concert
conduct
confirm
congress
connect
consider
control
convince
cook
cool
copper
copy
coral
core
corn
correct
cost
cotton
couch
country
couple
course
cousin
cover
coyote
crack
cradle
craft
cram
crane
crash
crater
crawl
crazy
cream
credit
creek
crew
cricket
crime
crisp
critic
crop
cross
crouch
crowd
crucial
cruel
cruise
crumble
crunch
crush
cry
crystal
cube
culture
cup
cupboard
curious
current
curtain
curve
cushion
custom
cute
cycle
dad
damage
damp
dance
danger
daring
dash
daughter
dawn
day
deal
debate
debris
decade
december
decide
decline
decorate
decrease
deer
defense
define
defy
degree
delay
deliver
demand
demise
denial
dentist
deny
depart
depend
deposit
depth
deputy
derive
describe
desert
design
desk
despair
destroy
detail
detect
develop
device
devote
diagram
dial
diamond
diary
dice
diesel
diet
differ
digital
dignity
dilemma
dinner
dinosaur
direct
dirt
disagree
discover
disease
dish
dismiss
disorder
display
distance
divert
divide
divorce
dizzy
doctor
document
dog
doll
dolphin
domain
donate
donkey
donor
door
dose
double
dove
draft
dragon
drama
drastic
draw
dream
dress
drift
drill
drink
drip
drive
drop
drum
dry
duck
dumb
dune
during
dust
dutch
duty
dwarf
dynamic
eager
eagle
early
earn
earth
easily
east
easy
echo
ecology
economy
edge
edit
educate
effort
egg
eight
either
elbow
elder
electric
elegant
element
elephant
elevator
elite
else
embark
embody
embrace
emerge
emotion
employ
empower
empty
enable
enact
end
endless
endorse
enemy
energy
enforce
engage
engine
enhance
enjoy
enlist
enough
enrich
enroll
ensure
enter
entire
entry
envelope
episode
equal
equip
era
erase
erode
erosion
error
erupt
escape
essay
essence
estate
eternal
ethics
evidence
evil
evoke
evolve
exact
example
excess
exchange
excite
exclude
excuse
execute
exercise
exhaust
exhibit
exile
exist
exit
exotic
expand
expect
expire
explain
expose
express
extend
extra
eye
eyebrow
fabric
face
faculty
fade
faint
faith
fall
false
fame
family
famous
fan
fancy
fantasy
farm
fashion
fat
fatal
father
fatigue
fault
favorite
feature
february
federal
fee
feed
feel
female
fence
festival
fetch
fever
few
fiber
fiction
field
figure
file
film
filter
final
find
fine
finger
finish
fire
firm
first
fiscal
fish
fit
fitness
fix
flag
flame
flash
flat
flavor
flee
flight
flip
float
flock
floor
flower
fluid
flush
fly
foam
focus
fog
foil
fold
follow
food
foot
force
forest
forget
fork
fortune
forum
forward
fossil
foster
found
fox
fragile
frame
frequent
fresh
friend
fringe
frog
front
frost
frown
frozen
fruit
fuel
fun
funny
furnace
fury
future
gadget
gain
galaxy
gallery
game
gap
garage
garbage
garden
garlic
garment
gas
gasp
gate
gather
gauge
gaze
general
genius
genre
gentle
genuine
gesture
ghost
giant
gift
giggle
ginger
giraffe
girl
give
glad
glance
glare
glass
glide
glimpse
globe
gloom
glory
glove
glow
glue
goat
goddess
gold
good
goose
gorilla
gospel
gossip
govern
gown
grab
grace
grain
grant
grape
grass
gravity
great
green
grid
grief
grit
grocery
group
grow
grunt
guard
guess
guide
guilt
guitar
gun
gym
habit
hair
half
hammer
hamster
hand
happy
harbor
hard
harsh
harvest
hat
have
hawk
hazard
head
health
heart
heavy
hedgehog
height
hello
helmet
help
hen
hero
hidden
high
hill
hint
hip
hire
history
hobby
hockey
hold
hole
holiday
hollow
home
honey
hood
hope
horn
horror
horse
hospital
host
hotel
hour
hover
hub
huge
human
humble
humor
hundred
hungry
hunt
hurdle
hurry
hurt
husband
hybrid
ice
icon
idea
identify
idle
ignore
ill
illegal
illness
image
imitate
immense
immune
impact
impose
improve
impulse
inch
include
income
increase
index
indicate
indoor
industry
infant
inflict
inform
inhale
inherit
initial
inject
injury
inmate
inner
innocent
input
inquiry
insane
insect
inside
inspire
install
intact
interest
into
invest
invite
involve
iron
island
isolate
issue
item
ivory
jacket
jaguar
jar
jazz
jealous
jeans
jelly
jewel
job
join
joke
journey
joy
judge
juice
jump
jungle
junior
junk
just
kangaroo
keen
keep
ketchup
key
kick
kid
kidney
kind
kingdom
kiss
kit
kitchen
kite
kitten
kiwi
knee
knife
knock
know
lab
label
labor
ladder
lady
lake
lamp
language
laptop
large
later
latin
laugh
laundry
lava
law
lawn
lawsuit
layer
lazy
leader
leaf
learn
leave
lecture
left
leg
legal
legend
leisure
lemon
lend
length
lens
leopard
lesson
letter
level
liar
liberty
library
license
life
lift
light
like
limb
limit
link
lion
liquid
list
little
live
lizard
load
loan
lobster
local
lock
logic
lonely
long
loop
lottery
loud
lounge
love
loyal
lucky
luggage
lumber
lunar
lunch
luxury
lyrics
machine
mad
magic
magnet
maid
mail
main
major
make
mammal
man
manage
mandate
mango
mansion
manual
maple
marble
march
margin
marine
market
marriage
mask
mass
master
match
material
math
matrix
matter
maximum
maze
meadow
mean
measure
meat
mechanic
medal
media
melody
melt
member
memory
mention
menu
mercy
merge
merit
merry
mesh
message
metal
method
middle
midnight
milk
million
mimic
mind
minimum
minor
minute
miracle
mirror
misery
miss
mistake
mix
mixed
mixture
mobile
model
modify
mom
moment
monitor
monkey
monster
month
moon
moral
more
morning
mosquito
mother
motion
motor
mountain
mouse
move
movie
much
muffin
mule
multiply
muscle
museum
mushroom
music
must
mutual
myself
mystery
myth
naive
name
napkin
narrow
nasty
nation
nature
near
neck
need
negative
neglect
neither
nephew
nerve
nest
net
network
neutral
never
news
next
nice
night
noble
noise
nominee
noodle
normal
north
nose
notable
note
nothing
notice
novel
now
nuclear
number
nurse
nut
oak
obey
object
oblige
obscure
observe
obtain
obvious
occur
ocean
october
odor
off
offer
office
often
oil
okay
old
olive
olympic
omit
once
one
onion
online
only
open
opera
opinion
oppose
option
orange
orbit
orchard
order
ordinary
organ
orient
original
orphan
ostrich
other
outdoor
outer
output
outside
oval
oven
over
own
owner
oxygen
oyster
ozone
pact
paddle
page
pair
palace
palm
panda
panel
panic
panther
paper
parade
parent
park
parrot
party
pass
patch
path
patient
patrol
pattern
pause
pave
payment
peace
peanut
pear
peasant
pelican
pen
penalty
pencil
people
pepper
perfect
permit
person
pet
phone
photo
phrase
physical
piano
picnic
picture
piece
pig
pigeon
pill
pilot
pink
pioneer
pipe
pistol
pitch
pizza
place
planet
plastic
plate
play
please
pledge
pluck
plug
plunge
poem
poet
point
polar
pole
police
pond
pony
pool
popular
portion
position
possible
post
potato
pottery
poverty
powder
power
practice
praise
predict
prefer
prepare
present
pretty
prevent
price
pride
primary
print
priority
prison
private
prize
problem
process
produce
profit
program
project
promote
proof
property
prosper
protect
proud
provide
public
pudding
pull
pulp
pulse
pumpkin
punch
pupil
puppy
purchase
purity
purpose
purse
push
put
puzzle
pyramid
quality
quantum
quarter
question
quick
quit
quiz
quote
rabbit
raccoon
race
rack
radar
radio
rail
rain
raise
rally
ramp
ranch
random
range
rapid
rare
rate
rather
raven
raw
razor
ready
real
reason
rebel
rebuild
recall
receive
recipe
record
recycle
reduce
reflect
reform
refuse
region
regret
regular
reject
relax
release
relief
rely
remain
remember
remind
remove
render
renew
rent
reopen
repair
repeat
replace
report
require
rescue
resemble
resist
resource
response
result
retire
retreat
return
reunion
reveal
review
reward
rhythm
rib
ribbon
rice
rich
ride
ridge
rifle
right
rigid
ring
riot
ripple
risk
ritual
rival
river
road
roast
robot
robust
rocket
romance
roof
rookie
room
rose
rotate
rough
round
route
royal
rubber
rude
rug
rule
run
runway
rural
sad
saddle
sadness
safe
sail
salad
salmon
salon
salt
salute
same
sample
sand
satisfy
satoshi
sauce
sausage
save
say
scale
scan
scare
scatter
scene
scheme
school
science
scissors
scorpion
scout
scrap
screen
script
scrub
sea
search
season
seat
second
secret
section
security
seed
seek
segment
select
sell
seminar
senior
sense
sentence
series
service
session
settle
setup
seven
shadow
shaft
shallow
share
shed
shell
sheriff
shield
shift
shine
ship
shiver
shock
shoe
shoot
shop
short
shoulder
shove
shrimp
shrug
shuffle
shy
sibling
sick
side
siege
sight
sign
silent
silk
silly
silver
similar
simple
since
sing
siren
sister
situate
six
size
skate
sketch
ski
skill
skin
skirt
skull
slab
slam
sleep
slender
slice
slide
slight
slim
slogan
slot
slow
slush
small
smart
smile
smoke
smooth
snack
snake
snap
sniff
snow
soap
soccer
social
sock
soda
soft
solar
soldier
solid
solution
solve
someone
song
soon
sorry
sort
soul
sound
soup
source
south
space
spare
spatial
spawn
speak
special
speed
spell
spend
sphere
spice
spider
spike
spin
spirit
split
spoil
sponsor
spoon
sport
spot
spray
spread
spring
spy
square
squeeze
squirrel
stable
stadium
staff
stage
stairs
stamp
stand
start
state
stay
steak
steel
stem
step
stereo
stick
still
sting
stock
stomach
stone
stool
story
stove
strategy
street
strike
strong
struggle
student
stuff
stumble
style
subject
submit
subway
success
such
sudden
suffer
sugar
suggest
suit
summer
sun
sunny
sunset
super
supply
supreme
sure
surface
surge
surprise
surround
survey
suspect
sustain
swallow
swamp
swap
swarm
swear
sweet
swift
swim
swing
switch
sword
symbol
symptom
syrup
system
table
tackle
tag
tail
talent
talk
tank
tape
target
task
taste
tattoo
taxi
teach
team
tell
ten
tenant
tennis
tent
term
test
text
thank
that
theme
then
theory
there
they
thing
this
thought
three
thrive
throw
thumb
thunder
ticket
tide
tiger
tilt
timber
time
tiny
tip
tired
tissue
title
toast
tobacco
today
toddler
toe
together
toilet
token
tomato
tomorrow
tone
tongue
tonight
tool
tooth
top
topic
topple
torch
tornado
tortoise
toss
total
tourist
toward
tower
town
toy
track
trade
traffic
tragic
train
transfer
trap
trash
travel
tray
treat
tree
trend
trial
tribe
trick
trigger
trim
trip
trophy
trouble
truck
true
truly
trumpet
trust
truth
try
tube
tuition
tumble
tuna
tunnel
turkey
turn
turtle
twelve
twenty
twice
twin
twist
two
type
typical
ugly
umbrella
unable
unaware
uncle
uncover
under
undo
unfair
unfold
unhappy
uniform
unique
unit
universe
unknown
unlock
until
unusual
unveil
update
upgrade
uphold
upon
upper
upset
urban
urge
usage
use
used
useful
useless
usual
utility
vacant
vacuum
vague
valid
valley
valve
van
vanish
vapor
various
vast
vault
vehicle
velvet
vendor
venture
venue
verb
verify
version
very
vessel
veteran
viable
vibrant
vicious
victory
video
view
village
vintage
violin
virtual
virus
visa
visit
visual
vital
vivid
vocal
voice
void
volcano
volume
vote
voyage
wage
wagon
wait
walk
wall
walnut
want
warfare
warm
warrior
wash
wasp
waste
water
wave
way
wealth
weapon
wear
weasel
weather
web
wedding
weekend
weird
welcome
west
wet
whale
what
wheat
wheel
when
where
whip
whisper
wide
width
wife
wild
will
win
window
wine
wing
wink
winner
winter
wire
wisdom
wise
wish
witness
wolf
woman
wonder
wood
wool
word
work
world
worry
worth
wrap
wreck
wrestle
wrist
write
wrong
yard
year
yellow
you
young
youth
zebra
zero
zone
zoo`.split(`
`);
function Ch(e, t, o, n) {
  xd(e);
  const r = Ud({ dkLen: 32, asyncTick: 10 }, n), { c: s, dkLen: a, asyncTick: i } = r;
  if (Po(s), Po(a), Po(i), s < 1)
    throw new Error("iterations (c) should be >= 1");
  const c = ti(t), l = ti(o), d = new Uint8Array(a), y = zc.create(e, c), f = y._cloneInto().update(l);
  return { c: s, dkLen: a, asyncTick: i, DK: d, PRF: y, PRFSalt: f };
}
function Mh(e, t, o, n, r) {
  return e.destroy(), t.destroy(), n && n.destroy(), $d(r), o;
}
async function Ih(e, t, o, n) {
  const { c: r, dkLen: s, asyncTick: a, DK: i, PRF: c, PRFSalt: l } = Ch(e, t, o, n);
  let d;
  const y = new Uint8Array(4), f = Dd(y), p = new Uint8Array(c.outputLen);
  for (let h = 1, g = 0; g < s; h++, g += c.outputLen) {
    const v = i.subarray(g, g + c.outputLen);
    f.setInt32(0, h, !1), (d = l._cloneInto(d)).update(y).digestInto(p), v.set(p.subarray(0, v.length)), await Ld(r - 1, a, () => {
      c._cloneInto(d).update(p).digestInto(p);
      for (let m = 0; m < v.length; m++)
        v[m] ^= p[m];
    });
  }
  return Mh(c, l, i, d, p);
}
/*! scure-bip39 - MIT License (c) 2022 Patricio Palladino, Paul Miller (paulmillr.com) */
const Dh = (e) => e[0] === "あいこくしん";
function kl(e) {
  if (typeof e != "string")
    throw new TypeError("invalid mnemonic type: " + typeof e);
  return e.normalize("NFKD");
}
function El(e) {
  const t = kl(e), o = t.split(" ");
  if (![12, 15, 18, 21, 24].includes(o.length))
    throw new Error("Invalid mnemonic");
  return { nfkd: t, words: o };
}
function Sl(e) {
  Fd(e, 16, 20, 24, 28, 32);
}
const Lh = (e) => {
  const t = 8 - e.length / 4;
  return new Uint8Array([Ws(e)[0] >> t << t]);
};
function _l(e) {
  if (!Array.isArray(e) || e.length !== 2048 || typeof e[0] != "string")
    throw new Error("Wordlist: expected array of 2048 strings");
  return e.forEach((t) => {
    if (typeof t != "string")
      throw new Error("wordlist: non-string element: " + t);
  }), Xn.chain(Xn.checksum(1, Lh), Xn.radix2(11, !0), Xn.alphabet(e));
}
function xh(e, t) {
  const { words: o } = El(e), n = _l(t).decode(o);
  return Sl(n), n;
}
function Uh(e, t) {
  return Sl(e), _l(t).encode(e).join(Dh(t) ? "　" : " ");
}
function $h(e, t) {
  try {
    xh(e, t);
  } catch {
    return !1;
  }
  return !0;
}
const Bh = (e) => kl("mnemonic" + e);
function Fh(e, t = "") {
  return Ih(Bd, El(e).nfkd, Bh(t), { c: 2048, dkLen: 64 });
}
function Pl(e) {
  if (e.length !== 16)
    throw new Error("Recovery phrase entropy must be exactly 128 bits (16 bytes).");
  return Uh(e, bl);
}
function Vn(e) {
  try {
    return $h(Lr(e), bl);
  } catch {
    return !1;
  }
}
function Lr(e) {
  return e.trim().normalize("NFKD").toLowerCase().split(/\s+/u).join(" ");
}
async function ro(e) {
  return Fh(Lr(e), "");
}
const gr = [1024, 2048, 4096], gt = 4;
function qh(e) {
  const t = gt + e.length, o = gr.find((s) => s >= t);
  if (o === void 0)
    throw new Error(`Payload of ${e.length} bytes exceeds the largest padding bucket (${gr[gr.length - 1]} bytes minus ${gt}-byte length prefix).`);
  const n = new Uint8Array(o);
  return new DataView(n.buffer).setUint32(0, e.length, !1), n.set(e, gt), n;
}
function Gh(e) {
  if (!gr.includes(e.length))
    throw new Error(`Padded plaintext length ${e.length} does not match a known bucket.`);
  const o = new DataView(e.buffer, e.byteOffset, e.byteLength).getUint32(0, !1);
  if (o > e.length - gt)
    throw new Error("Declared payload length exceeds the padded bucket size.");
  const n = e.slice(gt, gt + o), r = e.slice(gt + o);
  for (const s of r)
    if (s !== 0)
      throw new Error("Padding bytes are not all zero; capsule plaintext is malformed.");
  return n;
}
function Vh(e) {
  const t = qd(e);
  if (t === void 0)
    throw new Error("Value is not JSON-serializable for canonicalization.");
  return t;
}
function Wh(e) {
  return _e(Vh(e));
}
const ct = 16, Jh = 283;
function jh(e) {
  if (![16, 24, 32].includes(e.length))
    throw new Error('"aes key" expected Uint8Array of length 16/24/32, got length=' + e.length);
}
function sa(e) {
  return e << 1 ^ Jh & -(e >> 7);
}
function $t(e, t) {
  let o = 0;
  for (; t > 0; t >>= 1)
    o ^= e & -(t & 1), e = sa(e);
  return o;
}
const cs = /* @__PURE__ */ (() => {
  const e = new Uint8Array(256);
  for (let o = 0, n = 1; o < 256; o++, n ^= sa(n))
    e[o] = n;
  const t = new Uint8Array(256);
  t[0] = 99;
  for (let o = 0; o < 255; o++) {
    let n = e[255 - o];
    n |= n << 8, t[e[o]] = (n ^ n >> 4 ^ n >> 5 ^ n >> 6 ^ n >> 7 ^ 99) & 255;
  }
  return In(e), t;
})(), Hh = /* @__PURE__ */ cs.map((e, t) => cs.indexOf(t)), Yh = (e) => e << 24 | e >>> 8, Co = (e) => e << 8 | e >>> 24;
function Al(e, t) {
  if (e.length !== 256)
    throw new Error("Wrong sbox length");
  const o = new Uint32Array(256).map((l, d) => t(e[d])), n = o.map(Co), r = n.map(Co), s = r.map(Co), a = new Uint32Array(256 * 256), i = new Uint32Array(256 * 256), c = new Uint16Array(256 * 256);
  for (let l = 0; l < 256; l++)
    for (let d = 0; d < 256; d++) {
      const y = l * 256 + d;
      a[y] = o[l] ^ n[d], i[y] = r[l] ^ s[d], c[y] = e[l] << 8 | e[d];
    }
  return { sbox: e, sbox2: c, T0: o, T1: n, T2: r, T3: s, T01: a, T23: i };
}
const aa = /* @__PURE__ */ Al(cs, (e) => $t(e, 3) << 24 | e << 16 | e << 8 | $t(e, 2)), Kl = /* @__PURE__ */ Al(Hh, (e) => $t(e, 11) << 24 | $t(e, 13) << 16 | $t(e, 9) << 8 | $t(e, 14)), Qh = /* @__PURE__ */ (() => {
  const e = new Uint8Array(16);
  for (let t = 0, o = 1; t < 16; t++, o = sa(o))
    e[t] = o;
  return e;
})();
function Rl(e) {
  ea(e);
  const t = e.length;
  jh(e);
  const { sbox2: o } = aa, n = [];
  (!_n || !Pn(e)) && n.push(e = An(e));
  const r = Xe(et(e)), s = r.length, a = (c) => Be(o, c, c, c, c), i = new Uint32Array(t + 28);
  i.set(r);
  for (let c = s; c < i.length; c++) {
    let l = i[c - 1];
    c % s === 0 ? l = a(Yh(l)) ^ Qh[c / s - 1] : s > 6 && c % s === 4 && (l = a(l)), i[c] = i[c - s] ^ l;
  }
  return In(...n), i;
}
function zh(e) {
  const t = Rl(e), o = t.slice(), n = t.length, { sbox2: r } = aa, { T0: s, T1: a, T2: i, T3: c } = Kl;
  for (let l = 0; l < n; l += 4)
    for (let d = 0; d < 4; d++)
      o[l + d] = t[n - l - 4 + d];
  In(t);
  for (let l = 4; l < n - 4; l++) {
    const d = o[l], y = Be(r, d, d, d, d);
    o[l] = s[y & 255] ^ a[y >>> 8 & 255] ^ i[y >>> 16 & 255] ^ c[y >>> 24];
  }
  return o;
}
function rt(e, t, o, n, r, s) {
  return e[o << 8 & 65280 | n >>> 8 & 255] ^ t[r >>> 8 & 65280 | s >>> 24 & 255];
}
function Be(e, t, o, n, r) {
  return e[t & 255 | o & 65280] | e[n >>> 16 & 255 | r >>> 16 & 65280] << 16;
}
function Di(e, t, o, n, r) {
  const { sbox2: s, T01: a, T23: i } = aa;
  let c = 0;
  t ^= e[c++], o ^= e[c++], n ^= e[c++], r ^= e[c++];
  const l = e.length / 4 - 2;
  for (let h = 0; h < l; h++) {
    const g = e[c++] ^ rt(a, i, t, o, n, r), v = e[c++] ^ rt(a, i, o, n, r, t), m = e[c++] ^ rt(a, i, n, r, t, o), E = e[c++] ^ rt(a, i, r, t, o, n);
    t = g, o = v, n = m, r = E;
  }
  const d = e[c++] ^ Be(s, t, o, n, r), y = e[c++] ^ Be(s, o, n, r, t), f = e[c++] ^ Be(s, n, r, t, o), p = e[c++] ^ Be(s, r, t, o, n);
  return { s0: d, s1: y, s2: f, s3: p };
}
function Xh(e, t, o, n, r) {
  const { sbox2: s, T01: a, T23: i } = Kl;
  let c = 0;
  t ^= e[c++], o ^= e[c++], n ^= e[c++], r ^= e[c++];
  const l = e.length / 4 - 2;
  for (let h = 0; h < l; h++) {
    const g = e[c++] ^ rt(a, i, t, r, n, o), v = e[c++] ^ rt(a, i, o, t, r, n), m = e[c++] ^ rt(a, i, n, o, t, r), E = e[c++] ^ rt(a, i, r, n, o, t);
    t = g, o = v, n = m, r = E;
  }
  const d = e[c++] ^ Be(s, t, r, n, o), y = e[c++] ^ Be(s, o, t, r, n), f = e[c++] ^ Be(s, n, o, t, r), p = e[c++] ^ Be(s, r, n, o, t);
  return { s0: d, s1: y, s2: f, s3: p };
}
function Zh(e) {
  if (ea(e), e.length % ct !== 0)
    throw new Error("aes-(cbc/ecb).decrypt ciphertext should consist of blocks with size " + ct);
}
function ew(e, t, o) {
  ea(e);
  let n = e.length;
  const r = n % ct;
  if (!t && r !== 0)
    throw new Error("aec/(cbc-ecb): unpadded plaintext with disabled padding");
  if (t) {
    let i = ct - r;
    i || (i = ct), n = n + i;
  }
  o = Zc(n, o), el(e, o), (!_n || !Pn(e)) && (e = An(e));
  const s = et(e);
  Xe(s);
  const a = et(o);
  return { b: s, o: a, out: o };
}
function tw(e, t) {
  if (!t)
    return e;
  const o = e.length;
  if (o === 0)
    throw new Error("aes/pkcs7: empty ciphertext not allowed");
  const n = e[o - 1];
  let r = 1;
  r &= n - 1 >>> 31 ^ 1, r &= 16 - n >>> 31 ^ 1;
  for (let s = 0; s < 16; s++) {
    const a = s - n >>> 31, i = (e[o - 1 - s] ^ n) === 0 ? 1 : 0;
    r &= i | a ^ 1;
  }
  if (!r)
    throw new Error("aes/pkcs7: wrong padding");
  return e.subarray(0, o - n);
}
function nw(e) {
  const t = new Uint8Array(16), o = et(t);
  t.set(e);
  const n = ct - e.length;
  for (let r = ct - n; r < ct; r++)
    t[r] = n;
  return o;
}
const Ol = /* @__PURE__ */ ey({ blockSize: 16, nonceLength: 16 }, function(t, o, n = {}) {
  const r = !n.disablePadding;
  return {
    encrypt(s, a) {
      const i = Rl(t), { b: c, o: l, out: d } = ew(s, r, a);
      let y = o;
      const f = [i];
      (!_n || !Pn(y)) && f.push(y = An(y));
      const p = et(y);
      Xe(p);
      let h = p[0], g = p[1], v = p[2], m = p[3], E = 0;
      for (; E + 4 <= c.length; )
        h ^= c[E + 0], g ^= c[E + 1], v ^= c[E + 2], m ^= c[E + 3], { s0: h, s1: g, s2: v, s3: m } = Di(i, h, g, v, m), l[E++] = h, l[E++] = g, l[E++] = v, l[E++] = m;
      if (r) {
        const S = nw(s.subarray(E * 4));
        Xe(S), h ^= S[0], g ^= S[1], v ^= S[2], m ^= S[3], { s0: h, s1: g, s2: v, s3: m } = Di(i, h, g, v, m), l[E++] = h, l[E++] = g, l[E++] = v, l[E++] = m;
      }
      return Xe(l), In(...f), d;
    },
    decrypt(s, a) {
      Zh(s);
      const i = zh(t);
      let c = o;
      const l = [i];
      (!_n || !Pn(c)) && l.push(c = An(c));
      const d = et(c);
      Xe(d), a = Zc(s.length, a), el(s, a), (!_n || !Pn(s)) && l.push(s = An(s));
      const y = et(s), f = et(a);
      Xe(y);
      let p = d[0], h = d[1], g = d[2], v = d[3];
      for (let m = 0; m + 4 <= y.length; ) {
        const E = p, S = h, k = g, O = v;
        p = y[m + 0], h = y[m + 1], g = y[m + 2], v = y[m + 3];
        const { s0: N, s1: I, s2: x, s3: q } = Xh(i, p, h, g, v);
        f[m++] = N ^ E, f[m++] = I ^ S, f[m++] = x ^ k, f[m++] = q ^ O;
      }
      return Xe(f), In(...l), tw(a, r);
    }
  };
});
function Tl(e, t) {
  const o = zr(new Uint8Array([2]), Cn(t));
  return Gd.getSharedSecret(e, o, !0).slice(1, 33);
}
function rw(e, t, o) {
  return ow(e, t, o, le(16));
}
function ow(e, t, o, n) {
  if (n.length !== 16)
    throw new Error("NIP-04 iv must be exactly 16 bytes.");
  const r = Tl(e, t), s = Ol(r, n).encrypt(_e(o));
  return `${Tr.encode(s)}?iv=${Tr.encode(n)}`;
}
function sw(e, t, o) {
  const n = o.indexOf("?iv=");
  if (n === -1)
    throw new Error('NIP-04 payload is missing its "?iv=" suffix.');
  const r = Tr.decode(o.slice(0, n)), s = Tr.decode(o.slice(n + 4)), a = Tl(e, t), i = Ol(a, s).decrypt(r);
  return Js(i);
}
function Nl(e) {
  const t = _(e.privateKey);
  return pe({
    pubkey: t,
    created_at: e.createdAt,
    kind: Hd,
    tags: [
      ["e", e.eventIdToDelete],
      ["k", String(e.deletedEventKind)]
    ],
    content: e.reason ?? ""
  }, e.privateKey);
}
function aw() {
  const e = globalThis.WebSocket;
  if (!e)
    throw new Error("No global WebSocket implementation is available in this environment.");
  return e;
}
const xr = 1e3, Li = 3e3, iw = 262144;
function cw(e) {
  const t = Math.min(e.limit ?? xr, xr);
  return Math.max(50, t * 3);
}
const lw = 2048, uw = 1e4, dw = 100;
function yw(e, t) {
  if (e.size >= lw) {
    const o = e.values().next().value;
    o !== void 0 && e.delete(o);
  }
  e.add(t);
}
const fw = 28, hw = 3e3, ls = /* @__PURE__ */ new Set(), vr = [], xi = (e) => {
  ls.delete(e) && vr.shift()?.();
}, ww = () => new Promise((e) => {
  const t = () => {
    clearTimeout(o);
    const n = vr.indexOf(t);
    n >= 0 && vr.splice(n, 1), e();
  }, o = setTimeout(t, hw);
  vr.push(t);
});
class Cl extends Error {
}
class an {
  url;
  ws = null;
  connectPromise = null;
  subs = /* @__PURE__ */ new Map();
  pendingPublishes = /* @__PURE__ */ new Map();
  authPrivateKey;
  connectTimeoutMs;
  authenticated = !1;
  /** Settles when the relay has answered the last sign-in sent on this socket. */
  signIn = null;
  constructor(t, o = {}) {
    if (!sn(t))
      throw new Error("Relay URL must use secure WebSockets, except for an explicit loopback development endpoint.");
    this.url = t, this.authPrivateKey = o.authPrivateKey, this.connectTimeoutMs = o.connectTimeoutMs ?? 8e3;
  }
  async connect() {
    if (this.connectPromise)
      return this.connectPromise;
    if (ls.size < fw)
      return this.connectPromise = this.open();
    const t = ww().then(() => {
      if (this.connectPromise !== t)
        throw new Error(`Closed before it connected to relay ${this.url}`);
      return this.open();
    });
    return this.connectPromise = t;
  }
  open() {
    return new Promise((t, o) => {
      const n = aw(), r = new n(this.url);
      this.ws = r, ls.add(r);
      const s = setTimeout(() => {
        o(new Error(`Timed out connecting to relay ${this.url}`));
      }, this.connectTimeoutMs);
      r.addEventListener("open", () => {
        clearTimeout(s);
        for (const [a, i] of this.subs)
          r.send(JSON.stringify(["REQ", a, i.filter]));
        t();
      }), r.addEventListener("error", () => {
        clearTimeout(s), r.readyState !== r.OPEN && (xi(r), this.ws === r && (this.connectPromise = null)), o(new Cl(`WebSocket error connecting to relay ${this.url}`));
      }), r.addEventListener("close", () => {
        xi(r), this.signIn = null, this.connectPromise = null;
      }), r.addEventListener("message", (a) => {
        this.handleMessage(String(a.data));
      });
    });
  }
  close() {
    this.ws?.close(), this.ws = null, this.connectPromise = null, this.subs.clear(), this.pendingPublishes.clear();
  }
  /** Closed, and waited for until the relay has answered the close, `mostMs` at most: its place is free only then. */
  async closeAndWait(t = 1e3) {
    const o = this.ws, n = o && o.readyState !== o.CLOSED ? new Promise((r) => {
      const s = setTimeout(r, t);
      o.addEventListener("close", () => (clearTimeout(s), r()));
    }) : null;
    this.close(), await n;
  }
  send(t) {
    if (!this.ws)
      throw new Error("Not connected to relay.");
    this.ws.send(JSON.stringify(t));
  }
  handleMessage(t) {
    if (t.length > iw)
      return;
    let o;
    try {
      o = JSON.parse(t);
    } catch {
      return;
    }
    if (!Array.isArray(o) || typeof o[0] != "string")
      return;
    const [n, ...r] = o;
    if (n === "EVENT") {
      const [s, a] = r;
      if (typeof s != "string")
        return;
      const i = this.subs.get(s);
      if (!i)
        return;
      const c = a?.id;
      if (typeof c != "string" || i.seenIds.has(c))
        return;
      if (i.onEvent) {
        const y = Date.now();
        if (y - i.liveWindowStart >= uw && (i.liveWindowStart = y, i.liveVerifies = 0), i.liveVerifies >= dw)
          return;
        i.liveVerifies++;
        const f = ni.check(a);
        if (!f || !Ui(f, i.filter))
          return;
        yw(i.seenIds, f.id), i.onEvent(f);
        return;
      }
      const l = Math.min(i.filter.limit ?? xr, xr);
      if (i.events.length >= l || i.verifyBudget <= 0)
        return;
      i.verifyBudget--;
      const d = ni.check(a);
      if (!d || !Ui(d, i.filter))
        return;
      i.seenIds.add(d.id), i.events.push(d);
      return;
    }
    if (n === "EOSE") {
      const [s] = r;
      if (typeof s != "string")
        return;
      this.subs.get(s)?.onEose();
      return;
    }
    if (n === "OK") {
      const [s, a, i] = r;
      if (typeof s != "string" || typeof a != "boolean" || i !== void 0 && typeof i != "string")
        return;
      this.pendingPublishes.get(s)?.({ ok: a, message: i ?? "" }), this.pendingPublishes.delete(s);
      return;
    }
    if (n === "AUTH") {
      const [s] = r;
      if (typeof s != "string")
        return;
      this.respondToAuthChallenge(s);
      return;
    }
  }
  async respondToAuthChallenge(t) {
    if (!this.authPrivateKey)
      return;
    const o = _(this.authPrivateKey), n = pe({
      pubkey: o,
      created_at: Math.floor(Date.now() / 1e3),
      kind: Yd,
      tags: [
        ["relay", this.url],
        ["challenge", t]
      ],
      content: ""
    }, this.authPrivateKey);
    this.authenticated = !0, this.signIn = new Promise((r) => {
      const s = setTimeout(() => (this.pendingPublishes.delete(n.id), r(!1)), Li);
      this.pendingPublishes.set(n.id, ({ ok: a }) => (clearTimeout(s), r(a)));
    }), this.send(["AUTH", n]);
  }
  isAuthenticated() {
    return this.authenticated;
  }
  /**
   * Send a record. A relay that asks for a sign-in first, as BitRelay does for the room it keeps for login records, is
   * signed in to as the record's own key, where that is this connection's, and sent the same record once more. Once
   * only: a second refusal is its answer. Never signed in as any other key.
   */
  async publish(t, o = 8e3) {
    const n = await this.sendOnce(t, o);
    if (n.ok || !n.message.startsWith("auth-required:") || !this.authPrivateKey || _(this.authPrivateKey) !== t.pubkey)
      return n;
    for (let r = 0; !this.signIn && r < Li; r += 50)
      await new Promise((s) => setTimeout(s, 50));
    return await this.signIn ? this.sendOnce(t, o) : n;
  }
  async sendOnce(t, o) {
    return await this.connect(), new Promise((n) => {
      const r = setTimeout(() => {
        this.pendingPublishes.delete(t.id), n({ ok: !1, message: "timeout: no OK received from relay" });
      }, o);
      this.pendingPublishes.set(t.id, (s) => {
        clearTimeout(r), n(s);
      }), this.send(["EVENT", t]);
    });
  }
  /**
   * Opens a subscription that stays live past EOSE: every verified,
   * filter-matching event is delivered to `onEvent` as it arrives, until the
   * returned handle is closed. Survives socket drops -- connect() re-issues
   * REQ for all open subscriptions on reopen -- though events published while
   * the socket was down are only seen if the relay replays them on the new REQ.
   */
  async subscribeLive(t, o) {
    await this.connect();
    const n = we(le(8));
    return this.subs.set(n, {
      events: [],
      seenIds: /* @__PURE__ */ new Set(),
      verifyBudget: Number.POSITIVE_INFINITY,
      liveWindowStart: Date.now(),
      liveVerifies: 0,
      filter: t,
      onEose: () => {
      },
      onEvent: o
    }), this.send(["REQ", n, t]), {
      close: () => {
        if (this.subs.delete(n))
          try {
            this.send(["CLOSE", n]);
          } catch {
          }
      }
    };
  }
  async queryOnce(t, o = 8e3) {
    await this.connect();
    const n = we(le(8));
    return new Promise((r, s) => {
      const a = [], i = (l) => {
        clearTimeout(c), this.subs.delete(n);
        try {
          this.send(["CLOSE", n]);
        } catch {
        }
        l ? s(l) : r(a);
      }, c = setTimeout(() => i(new Error("relay did not answer the subscription before the timeout")), o);
      this.subs.set(n, {
        events: a,
        seenIds: /* @__PURE__ */ new Set(),
        verifyBudget: cw(t),
        liveWindowStart: 0,
        liveVerifies: 0,
        filter: t,
        onEose: () => i()
      }), this.send(["REQ", n, t]);
    });
  }
}
function Ui(e, t) {
  if (t.ids && !t.ids.some((o) => e.id.startsWith(o)) || t.authors && !t.authors.some((o) => e.pubkey.startsWith(o)) || t.kinds && !t.kinds.includes(e.kind) || t.since !== void 0 && e.created_at < t.since || t.until !== void 0 && e.created_at > t.until)
    return !1;
  for (const [o, n] of Object.entries(t)) {
    if (!o.startsWith("#") || !Array.isArray(n))
      continue;
    const r = o.slice(1), s = n;
    if (!e.tags.some((a) => a[0] === r && s.some((i) => i === (a[1] ?? ""))))
      return !1;
  }
  return !0;
}
const Wn = null, ia = [
  // BitRelay, first (the owner, 2026-12-21 and 22: the default relay of all our apps). One more copy: see
  // UNCOUNTED_VAULT_RELAYS.
  "wss://relay.bitblocks.network",
  "wss://nos.lol",
  "wss://offchain.pub",
  "wss://nostr.bitcoiner.social",
  "wss://relay.mostr.pub",
  "wss://nostr-pub.wellorder.net",
  "wss://relay.primal.net",
  "wss://relay.snort.social",
  "wss://relay.damus.io",
  // Added 2026-11-18 after `scripts/relay-probe.mjs` measured the eight above
  // from one machine: nos.lol, relay.primal.net and relay.snort.social stored
  // everything; relay.mostr.pub and nostr-pub.wellorder.net never connected;
  // relay.damus.io connected about one time in eight; nostr.bitcoiner.social
  // intermittently refused capsule keys ("pubkey is not in our web of
  // trust"); and offchain.pub acknowledged and returned capsules, then held
  // only half of them minutes later. That is about four dependable relays,
  // and an account whose owner lost it to exactly this.
  //
  // NOTHING ABOVE IS REMOVED. Existing accounts live on those relays, and a
  // client that stopped asking them could no longer find those accounts.
  // These five each stored 8 of 8 capsule-shaped test events from throwaway
  // keys and still held all 8 on two later re-reads. That is minutes of
  // evidence, not months: re-run the probe before trusting any of them more.
  "wss://nostr.mom",
  "wss://relay.nostr.net",
  "wss://nostr-01.yakihonne.com",
  "wss://relay.nostr.wirednet.jp",
  "wss://nostr.sathoarder.com"
  // Measured again 2026-11-20, from one machine, re-read 15 to 17 minutes after publishing. NOTHING IS CHANGED BY
  // IT: one run adds no relay and removes none.
  //   Held 8 of 8: nos.lol, nostr.bitcoiner.social, relay.primal.net, nostr-01.yakihonne.com,
  //     relay.nostr.wirednet.jp, nostr.sathoarder.com.
  //   Accepted 8, held about half: offchain.pub (4), nostr.mom (4, then 3).
  //   Accepted 8, held 0 in one run and 4 in another: relay.snort.social.
  //   One of eight stored: relay.damus.io. Never connected: relay.mostr.pub, nostr-pub.wellorder.net,
  //     relay.nostr.net.
  // So six of these thirteen kept an account, against the floor of two acknowledgements.
  // Of 60 relays that NIP-66 monitors listed as open, 49 refused a capsule from a key they did not know. Five not
  // on this list held 8 of 8 through the re-read, once: nostr.hanshan.io, relay.nearhood.co.uk, relay.jmoose.rocks,
  // relay-fra.zombi.cloudrodion.com, relay.solomonstr.com. They are candidates for the next run, and are added
  // only if they hold again on another day (CONTRIBUTING.md, "Before a promotion: the relay probe").
], cn = ["wss://relay.bitblocks.network"], oo = ["wss://relay.mostr.pub", "wss://nostr-pub.wellorder.net"];
function bt(e, t = oo) {
  const o = [...new Set(e)].filter((n) => !t.includes(n));
  return o.length > 0 ? o : [...new Set(e)];
}
const ca = [
  "wss://purplepag.es",
  "wss://relay.nostr.band",
  "wss://nostr-pub.wellorder.net",
  "wss://relay.primal.net",
  // Added 2026-11-18: relay.nostr.band timed out and nostr-pub.wellorder.net
  // never connected in the same measurement, leaving two working lookups.
  "wss://nos.lol"
], pw = [], gw = /^[0-9a-f]{64}$/u, vw = 64;
function Mo(e) {
  return Array.isArray(e) && e.length <= vw && e.every((t) => typeof t == "string" && sn(t)) && new Set(e).size === e.length;
}
function so(e, t = Wn, o = -1) {
  if (!t || !gw.test(t) || /^0{64}$/u.test(t) || !C(e) || e.pubkey !== t || e.kind !== ue || lt(e, "d") !== Xc)
    return null;
  try {
    const n = JSON.parse(e.content);
    if (typeof n != "object" || n === null || Array.isArray(n))
      return null;
    const r = n;
    return !Number.isSafeInteger(r.version) || r.version < 1 || r.version <= o || !Mo(r.vaultRelays) || !Mo(r.discoveryRelays) || r.deprecated !== void 0 && !Mo(r.deprecated) ? null : {
      version: r.version,
      vaultRelays: r.vaultRelays,
      discoveryRelays: r.discoveryRelays,
      ...r.deprecated === void 0 ? {} : { deprecated: r.deprecated }
    };
  } catch {
    return null;
  }
}
function mw(e) {
  return Math.max(0, e - 1);
}
function $i(e, t, o) {
  const n = t ? o === "vault" ? t.vaultRelays : t.discoveryRelays : [], r = new Set(t?.deprecated ?? []), s = new Set(e), a = [...new Set(n)].filter((i) => !r.has(i) && !s.has(i)).slice(0, mw(e.length));
  return [...e, ...a];
}
async function bw(e, t = Wn, o = -1, n = 6e3) {
  if (!t || e.length === 0)
    return null;
  const r = new F([...e]);
  let s;
  try {
    s = (await r.queryQuorum({ kinds: [ue], authors: [t], "#d": [Xc], limit: 3 }, n)).outcomes.flatMap((c) => c.events);
  } finally {
    r.closeAll();
  }
  let a = null;
  for (const i of s) {
    const c = so(i, t, o);
    c && (!a || c.version > a.list.version) && (a = { event: i, list: c });
  }
  return a;
}
const Ml = "bitlogin:bootstrap-relays:v1";
async function Il(e, t = Wn) {
  if (!t)
    return null;
  try {
    const o = await e.get(Ml);
    return o ? so(JSON.parse(o), t) : null;
  } catch {
    return null;
  }
}
function mr(e) {
  return {
    vaultRelays: $i(ia, e, "vault"),
    discoveryRelays: $i(ca, e, "discovery"),
    listVersion: e?.version ?? null
  };
}
async function kw(e, t = {}) {
  const o = t.maintainerPubkeyHex === void 0 ? Wn : t.maintainerPubkeyHex, n = await Il(e, o);
  if (!o)
    return mr(null);
  const r = mr(n), s = n?.version ?? -1;
  try {
    let a = await bw(t.queryRelayUrls ?? [.../* @__PURE__ */ new Set([...r.vaultRelays, ...r.discoveryRelays])], o, s, t.timeoutMs);
    if (!a) {
      const i = await Ew(t.httpsFallbackUrls ?? pw, o, s), c = i ? so(i, o, s) : null;
      i && c && (a = { event: i, list: c });
    }
    return a ? (await e.set(Ml, JSON.stringify(a.event)), mr(a.list)) : r;
  } catch {
    return r;
  }
}
async function Ew(e, t = Wn, o = -1) {
  if (!t)
    return null;
  for (const n of e)
    try {
      if (new URL(n).protocol !== "https:")
        continue;
      const r = await fetch(n);
      if (!r.ok || Number(r.headers.get("content-length") ?? 0) > 1e6)
        continue;
      const a = await r.text();
      if (a.length > 1e6)
        continue;
      const i = JSON.parse(a);
      if (C(i) && so(i, t, o))
        return i;
    } catch {
    }
  return null;
}
const la = 6, Sw = 1e3, _w = 2e3, Bi = "timeout: an extra copy, not waited for longer than the rest", Fi = "Not waited for: it didn't answer a moment ago.";
class F {
  connections = /* @__PURE__ */ new Map();
  kept;
  atOnce;
  notWaitedFor;
  extras;
  heard;
  constructor(t, o = {}) {
    this.kept = !!o.connectionFor, this.atOnce = this.kept ? 0 : o.atOnce ?? 0, this.notWaitedFor = o.notWaitedFor ?? (() => !1), this.heard = o.heard ?? (() => {
    }), this.extras = o.extras ?? cn;
    for (const n of new Set(t))
      this.connections.set(n, o.connectionFor ? o.connectionFor(n) : new an(n, o));
  }
  /** `work` for each relay, answers in the order given: all together, or `atOnce` at a time. */
  async each(t, o, n) {
    if (!this.atOnce) {
      const i = t.map((y) => ({ url: y[0], extra: this.extras.includes(y[0]), done: o(y) })), c = i.filter((y) => !y.extra);
      if (c.length === 0 || c.length === i.length)
        return Promise.all(i.map((y) => y.done));
      let l;
      const d = Promise.all(c.map((y) => y.done)).then(() => new Promise((y) => l = setTimeout(y, _w)));
      try {
        return await Promise.all(i.map((y) => y.extra ? Promise.race([y.done, d.then(() => n(y.url))]) : y.done));
      } finally {
        clearTimeout(l);
      }
    }
    const r = [];
    let s = 0;
    const a = async () => {
      for (; s < t.length; ) {
        const i = s++;
        r[i] = await o(t[i]).finally(() => t[i][1].closeAndWait());
      }
    };
    return await Promise.all(Array.from({ length: this.atOnce }, a)), r;
  }
  /** Ask or send; where work goes a few at a time, a refused connection gets one fresh try. */
  async tried(t) {
    try {
      return await t();
    } catch (o) {
      if (!this.atOnce || !(o instanceof Cl))
        throw o;
      return await new Promise((n) => setTimeout(n, Sw)), t();
    }
  }
  /** The relays waited for this time, and the ones not: those that failed a moment ago, unless that is every one. */
  split() {
    const t = [...this.connections.entries()], o = t.filter(([n]) => this.notWaitedFor(n));
    return o.length === t.length ? { waited: t, skipped: [] } : { waited: t.filter(([n]) => !this.notWaitedFor(n)), skipped: o };
  }
  /** A record sent to a relay not waited for: it has the copy when it comes back, and nothing waits on it. */
  sendUnwaited(t, o, n) {
    for (const [r, s] of t)
      s.publish(o, n).then((a) => this.heard(r, !0), () => this.heard(r, !1));
    return t.map(([r]) => ({ relayUrl: r, result: { ok: !1, message: Fi } }));
  }
  get relayUrls() {
    return [...this.connections.keys()];
  }
  /** Queries every configured relay and waits for a quorum of responses (or all timeouts) before returning (§16.2). */
  async queryQuorum(t, o = 8e3) {
    const { waited: n, skipped: r } = this.split(), a = [...await this.each(n, async ([l, d]) => {
      try {
        const y = await this.tried(() => d.queryOnce(t, o));
        return this.heard(l, !0), { relayUrl: l, events: y, responded: !0 };
      } catch (y) {
        return this.heard(l, !1), { relayUrl: l, events: [], responded: !1, error: y.message };
      }
    }, (l) => ({ relayUrl: l, events: [], responded: !1, error: Bi })), ...r.map(([l]) => ({ relayUrl: l, events: [], responded: !1, error: Fi }))], i = a.filter((l) => l.responded).length, c = a.length;
    return {
      outcomes: a,
      quorumMet: i >= Math.ceil(c / 2),
      respondedCount: i,
      totalCount: c
    };
  }
  /** Publishes an event to every configured relay, best-effort (§15.6, §24.4). */
  async publishAll(t, o = 8e3) {
    const { waited: n, skipped: r } = this.split(), s = this.sendUnwaited(r, t, o);
    return [...await this.each(n, async ([i, c]) => {
      try {
        const l = await this.tried(() => c.publish(t, o));
        return this.heard(i, !l.message.startsWith("timeout")), { relayUrl: i, result: l };
      } catch (l) {
        return this.heard(i, !1), { relayUrl: i, result: { ok: !1, message: l.message } };
      }
    }, (i) => ({ relayUrl: i, result: { ok: !1, message: Bi } })), ...s];
  }
  /**
   * Sent to every relay, as `publishAll`; but finished once every relay has answered, or `graceMs` after `enough` of
   * them have taken it. A relay that connects and never answers then costs the grace, not the whole timeout. With
   * fewer than `enough` taking it, the whole timeout is waited, so nothing is called taken out of impatience. A relay
   * not waited for is reported as not having taken it.
   */
  publishEnough(t, o = 8e3, n = 2, r = 1500) {
    const { waited: s, skipped: a } = this.split(), i = this.sendUnwaited(a, t, o);
    return new Promise((c) => {
      const l = /* @__PURE__ */ new Map();
      let d = 0, y = null, f = !1;
      const p = () => {
        f || (f = !0, y && clearTimeout(y), c([...s.map(([h]) => l.get(h) ?? { relayUrl: h, result: { ok: !1, message: "Not waited for." } }), ...i]));
      };
      if (s.length === 0)
        return p();
      for (const [h, g] of s)
        g.publish(t, o).then((v) => (this.heard(h, !v.message.startsWith("timeout")), { relayUrl: h, result: v }), (v) => (this.heard(h, !1), { relayUrl: h, result: { ok: !1, message: v.message } })).then((v) => {
          if (!f) {
            if (l.set(h, v), v.result.ok && d++, l.size === s.length)
              return p();
            d >= Math.min(n, s.length) && !y && (y = setTimeout(p, r));
          }
        });
    });
  }
  closeAll() {
    if (!this.kept)
      for (const t of this.connections.values())
        t.close();
  }
}
function Z(e) {
  return e.filter((t) => t.result.ok).length;
}
const ua = /^[0-9a-f]{64}$/u, Pw = 8, Aw = 4096, Kw = 256, Rw = 512;
class Ot extends Error {
  name = "BunkerUriParseError";
}
class Ow extends Error {
  name = "Nip46RequestTimeoutError";
  constructor(t, o) {
    super(`The remote signer did not answer ${t} within ${Math.round(o / 1e3)}s. It may be offline, or waiting for your approval on another device -- check your signer and try again.`);
  }
}
class Tw extends Error {
  name = "Nip46ErrorResponse";
}
function Nw(e) {
  let t;
  try {
    t = new URL(e.trim());
  } catch {
    return null;
  }
  const o = t.hostname === "localhost" || t.hostname === "127.0.0.1";
  return t.protocol === "https:" || t.protocol === "http:" && o ? t.toString() : null;
}
function Cw(e) {
  if (e.length > Aw)
    throw new Ot("That bunker URI is unreasonably long.");
  let t;
  try {
    t = new URL(e.trim());
  } catch {
    throw new Ot("That doesn't look like a valid URI.");
  }
  if (t.protocol !== "bunker:")
    throw new Ot("A remote-signer URI must start with bunker://");
  const o = (t.host || t.pathname.replace(/^\/+/u, "")).toLowerCase();
  if (!ua.test(o))
    throw new Ot("The bunker URI does not name a valid signer public key.");
  const n = [
    ...new Set(t.searchParams.getAll("relay").map((s) => s.trim()).filter((s) => s.length > 0 && s.length <= Rw))
  ].slice(0, Pw);
  if (n.length === 0)
    throw new Ot("The bunker URI names no relays -- without at least one relay= parameter there is no way to reach the signer.");
  const r = t.searchParams.get("secret") ?? void 0;
  if (r && r.length > Kw)
    throw new Ot("The bunker URI's secret is unreasonably long.");
  return { signerPubkey: o, relayUrls: n, secret: r || void 0 };
}
function Mw(e) {
  if (!ua.test(e.clientPubkey))
    throw new Error("Client public key must be 64 hex characters.");
  if (e.relayUrls.length === 0)
    throw new Error("At least one relay is required.");
  if (!e.secret)
    throw new Error("A nostrconnect secret is required.");
  const t = new URLSearchParams();
  for (const o of e.relayUrls)
    t.append("relay", o);
  return t.set("secret", e.secret), e.name && t.set("name", e.name), e.perms?.length && t.set("perms", e.perms.join(",")), `nostrconnect://${e.clientPubkey}?${t.toString()}`;
}
const Iw = 12e4;
class qi {
  clientSecretKey;
  clientPubkey;
  pointer;
  conversationKey;
  conns;
  onAuthUrl;
  requestTimeoutMs;
  pending = /* @__PURE__ */ new Map();
  subs = [];
  startPromise = null;
  userPubkeyKnown = null;
  closed = !1;
  constructor(t) {
    this.clientSecretKey = t.clientSecretKey, this.clientPubkey = _(t.clientSecretKey), this.pointer = t.pointer, this.conversationKey = vt(t.clientSecretKey, t.pointer.signerPubkey), this.onAuthUrl = t.onAuthUrl, this.requestTimeoutMs = t.requestTimeoutMs ?? Iw, this.conns = t.pointer.relayUrls.map((o) => new an(o, { authPrivateKey: t.clientSecretKey }));
  }
  /** The user pubkey this session signs for, once get_public_key has answered. */
  get userPublicKey() {
    return this.userPubkeyKnown;
  }
  async start() {
    if (this.closed)
      throw new Error("This signer connection is closed.");
    return this.startPromise || (this.startPromise = (async () => {
      const t = {
        kinds: [fr],
        authors: [this.pointer.signerPubkey],
        "#p": [this.clientPubkey]
      }, o = await Promise.allSettled(this.conns.map((n) => n.subscribeLive(t, (r) => this.handleResponse(r))));
      if (this.subs = o.filter((n) => n.status === "fulfilled").map((n) => n.value), this.subs.length === 0)
        throw this.startPromise = null, new Error("Could not reach any of the signer's relays.");
    })()), this.startPromise;
  }
  handleResponse(t) {
    if (t.pubkey !== this.pointer.signerPubkey)
      return;
    let o;
    try {
      o = JSON.parse(no(this.conversationKey, t.content));
    } catch {
      return;
    }
    if (typeof o.id != "string")
      return;
    const n = this.pending.get(o.id);
    if (n) {
      if (o.result === "auth_url") {
        if (!n.authUrlSeen && typeof o.error == "string" && o.error) {
          const r = Nw(o.error);
          r && (n.authUrlSeen = !0, this.onAuthUrl?.(r));
        }
        return;
      }
      if (this.pending.delete(o.id), clearTimeout(n.timer), typeof o.error == "string" && o.error) {
        n.reject(new Tw(o.error));
        return;
      }
      if (typeof o.result != "string") {
        n.reject(new Error("The signer returned a malformed response."));
        return;
      }
      n.resolve(o.result);
    }
  }
  async rpc(t, o) {
    await this.start();
    const n = we(le(8)), r = Nr(this.conversationKey, JSON.stringify({ id: n, method: t, params: o })), s = [["p", this.pointer.signerPubkey]], a = pe({
      pubkey: this.clientPubkey,
      created_at: Math.floor(Date.now() / 1e3),
      kind: fr,
      tags: s,
      content: r
    }, this.clientSecretKey), i = new Promise((d, y) => {
      const f = setTimeout(() => {
        this.pending.delete(n), y(new Ow(t, this.requestTimeoutMs));
      }, this.requestTimeoutMs);
      this.pending.set(n, { resolve: d, reject: y, timer: f, authUrlSeen: !1 });
    });
    if (i.catch(() => {
    }), !(await Promise.allSettled(this.conns.map((d) => d.publish(a)))).some((d) => d.status === "fulfilled" && d.value.ok)) {
      const d = this.pending.get(n);
      throw d && (this.pending.delete(n), clearTimeout(d.timer)), new Error("No relay accepted the request to the signer.");
    }
    return i;
  }
  /** bunker:// flow: announce ourselves; any non-error answer is acceptance. */
  async connect() {
    await this.rpc("connect", [this.pointer.signerPubkey, this.pointer.secret ?? ""]);
  }
  async getUserPublicKey() {
    const t = (await this.rpc("get_public_key", [])).trim().toLowerCase();
    if (!ua.test(t))
      throw new Error("The signer returned an invalid public key.");
    return this.userPubkeyKnown = t, t;
  }
  async signEvent(t) {
    const o = this.userPubkeyKnown ? { ...t, pubkey: this.userPubkeyKnown } : t, n = await this.rpc("sign_event", [JSON.stringify(o)]);
    let r;
    try {
      r = JSON.parse(n);
    } catch {
      throw new Error("The signer returned a malformed signed event.");
    }
    if (!C(r))
      throw new Error("The signer returned an event that does not verify.");
    if (this.userPubkeyKnown && r.pubkey !== this.userPubkeyKnown)
      throw new Error("The signer returned an event signed by a different identity.");
    if (r.kind !== t.kind || r.content !== t.content || r.created_at !== t.created_at || JSON.stringify(r.tags) !== JSON.stringify(t.tags))
      throw new Error("The signer returned a different event than the one requested.");
    return r;
  }
  async nip44Encrypt(t, o) {
    return this.rpc("nip44_encrypt", [t, o]);
  }
  async nip44Decrypt(t, o) {
    return this.rpc("nip44_decrypt", [t, o]);
  }
  async nip04Encrypt(t, o) {
    return this.rpc("nip04_encrypt", [t, o]);
  }
  async nip04Decrypt(t, o) {
    return this.rpc("nip04_decrypt", [t, o]);
  }
  /**
   * Pre-signs the courtesy protocol logout event (current NIP-46 defines
   * logout as exactly that -- a courtesy, never a security boundary). Must
   * run BEFORE close(), while the keys still exist; the caller then closes
   * IMMEDIATELY (local revocation must not wait on the network, BL-26) and
   * delivers the pre-signed event afterward via publishCourtesy().
   */
  buildLogoutEvent() {
    if (this.closed)
      return null;
    try {
      const t = we(le(8)), o = Nr(this.conversationKey, JSON.stringify({ id: t, method: "logout", params: [] }));
      return pe({
        pubkey: this.clientPubkey,
        created_at: Math.floor(Date.now() / 1e3),
        kind: fr,
        tags: [["p", this.pointer.signerPubkey]],
        content: o
      }, this.clientSecretKey);
    } catch {
      return null;
    }
  }
  /**
   * Best-effort, bounded delivery of a pre-signed event. Safe (and intended)
   * to run AFTER close(): it needs no key material, and RelayConnection
   * reconnects transiently to publish. Never throws.
   */
  async publishCourtesy(t, o = 2e3) {
    try {
      await Promise.race([
        Promise.allSettled(this.conns.map((n) => n.publish(t))),
        new Promise((n) => setTimeout(n, o))
      ]);
    } catch {
    } finally {
      for (const n of this.conns)
        n.close();
    }
  }
  close() {
    this.closed = !0;
    for (const t of this.subs)
      t.close();
    this.subs = [];
    for (const t of this.conns)
      t.close();
    for (const [, t] of this.pending)
      clearTimeout(t.timer), t.reject(new Error("The signer connection was closed."));
    this.pending.clear(), b(this.clientSecretKey), b(this.conversationKey);
  }
}
async function Dw(e) {
  const t = _(e.clientSecretKey), o = e.timeoutMs, n = e.relayUrls.map((s) => new an(s, { authPrivateKey: e.clientSecretKey })), r = () => {
    for (const s of n)
      s.close();
  };
  return new Promise((s, a) => {
    let i = !1;
    const c = () => l(new Error("The signer-connection attempt was cancelled.")), l = (p) => {
      i || (i = !0, clearTimeout(d), e.signal?.removeEventListener("abort", c), r(), p instanceof Error ? a(p) : s(p));
    }, d = setTimeout(() => l(new Error(`No signer connected within ${Math.round(o / 1e3)}s. Scan or paste the connection code in your signer app, then try again.`)), o);
    if (e.signal?.aborted) {
      c();
      return;
    }
    e.signal?.addEventListener("abort", c, { once: !0 });
    const y = { kinds: [fr], "#p": [t] }, f = (p) => {
      let h, g = null;
      try {
        g = vt(e.clientSecretKey, p.pubkey), h = JSON.parse(no(g, p.content));
      } catch {
        return;
      } finally {
        g && b(g);
      }
      h.result === e.secret && l({ signerPubkey: p.pubkey });
    };
    Promise.allSettled(n.map((p) => p.subscribeLive(y, f))).then((p) => {
      p.some((h) => h.status === "fulfilled") || l(new Error("Could not reach any relay to listen for the signer."));
    });
  });
}
class kt extends Error {
  reason;
  constructor(t) {
    super("Account not found or credentials incorrect."), this.name = "AccountNotFoundError", this.reason = t;
  }
}
class Gi extends Error {
  reason;
  /** For "unreached": how many listed relays couldn't be reached. */
  unreached;
  /** The reason, as a code that crosses a worker's boundary. */
  code;
  constructor(t, o = 0) {
    super(t === "slow" ? "Some of your relays didn't answer in time, so your account couldn't be read. Try again." : `Your account wasn't on the relays that answered, but ${o} of your relays couldn't be reached. Try again.`), this.name = "RelaysSlowError", this.reason = t, this.code = t, this.unreached = o;
  }
}
class Ue extends Error {
  constructor(t) {
    super(t), this.name = "RegistrationFailedError";
  }
}
class Dl extends Error {
  constructor(t = "An account already exists with this login name and password. Sign in instead, or choose different credentials.") {
    super(t), this.name = "AccountAlreadyExistsError";
  }
}
class ot extends Error {
  constructor(t) {
    super(t), this.name = "RecoveryFailedError";
  }
}
class Ll extends Error {
  seenGeneration;
  capsuleGeneration;
  constructor(t, o) {
    super(`This credential capsule reports generation ${o}, but this device has already seen generation ${t}. Refusing to log in with older, possibly-revoked credentials.`), this.name = "RollbackDetectedError", this.seenGeneration = t, this.capsuleGeneration = o;
  }
}
function Lw(e) {
  return Ws(zr(_e("bitlogin/password-salt/v1"), new Uint8Array([0]), _e(e))).slice(0, 16);
}
async function xn(e, t) {
  const o = Lw(t), n = Sf(e), r = await _f(n, o), s = rn(_t("bitlogin/password-root/v1"), r), a = Xr(s, "bitlogin/password-locator-signing/v1"), i = Pt(s, "bitlogin/password-capsule-encryption/v1", 32);
  return b(n, r, s), { locatorPrivateKey: a.scalar, capsuleKey: i };
}
function ao(e) {
  const t = rn(_t("bitlogin/recovery-root/v1"), e), o = Xr(t, "bitlogin/everyday-identity/v1");
  return b(t), o.scalar;
}
function da(e) {
  const t = rn(_t("bitlogin/recovery-root/v1"), e), o = Xr(t, "bitlogin/recovery-signing/v1"), n = Pt(t, "bitlogin/recovery-capsule-encryption/v1", 32);
  return b(t), { recoveryPrivateKey: o.scalar, capsuleKey: n };
}
function Un(e, t) {
  const o = t ?? Math.floor(Date.now() / 1e3);
  return e == null ? o : Math.max(o, e + 1);
}
const xw = { generation: -1, recoveryGeneration: -1 };
function ya(e) {
  return `bitlogin:hwm:${e}`;
}
async function fa(e, t) {
  const o = await e.get(ya(t));
  return o ? JSON.parse(o) : xw;
}
async function xl(e, t, o) {
  const n = await fa(e, t), r = {
    generation: Math.max(n.generation, o.generation ?? -1),
    recoveryGeneration: Math.max(n.recoveryGeneration, o.recoveryGeneration ?? -1)
  };
  return await e.set(ya(t), JSON.stringify(r)), r;
}
async function Uw(e, t, o = { generation: 0, recoveryGeneration: -1 }) {
  await e.set(ya(t), JSON.stringify(o));
}
function $w(e, t, o) {
  return pe({ pubkey: _(e), created_at: o, kind: Or, tags: [], content: JSON.stringify(t) }, e);
}
function Bw(e, t, o) {
  const n = t.map((r) => {
    const s = ["r", r.url];
    return r.read && !r.write && s.push("read"), r.write && !r.read && s.push("write"), s;
  });
  return pe({ pubkey: _(e), created_at: o, kind: Mn, tags: n, content: "" }, e);
}
function Fw(e, t, o) {
  return pe({
    pubkey: _(e),
    created_at: o,
    kind: Xs,
    tags: t.map((n) => ["relay", n]),
    content: ""
  }, e);
}
function qw(e) {
  return e.tags.filter((t) => t[0] === "r" && t[1]).map((t) => t[1]);
}
function Gw(e) {
  return e.tags.filter((t) => t[0] === "relay" && t[1]).map((t) => t[1]);
}
async function Vw(e) {
  const t = _(e.everydayPrivateKey), o = Math.floor(Date.now() / 1e3), n = [.../* @__PURE__ */ new Set([...e.generalRelays, ...e.dmRelays, ...e.discoveryRelays])], r = new F(n), [s, a, i] = await Promise.all([
    r.queryQuorum({ authors: [t], kinds: [Or] }),
    r.queryQuorum({ authors: [t], kinds: [Mn] }),
    r.queryQuorum({ authors: [t], kinds: [Xs] })
  ]);
  r.closeAll();
  const c = s.outcomes.some((v) => v.events.length > 0), l = a.outcomes.some((v) => v.events.length > 0), d = i.outcomes.some((v) => v.events.length > 0), y = new F(n);
  let f = null, p = null, h = null;
  const g = [];
  if (!c && (e.name || e.about || e.picture)) {
    const v = $w(e.everydayPrivateKey, { name: e.name, about: e.about, picture: e.picture }, o);
    g.push(y.publishAll(v).then((m) => void (f = m)));
  }
  if (!l) {
    const v = Bw(e.everydayPrivateKey, e.generalRelays.map((m) => ({ url: m, read: !0, write: !0 })), o);
    g.push(y.publishAll(v).then((m) => void (p = m)));
  }
  if (!d) {
    const v = Fw(e.everydayPrivateKey, e.dmRelays, o);
    g.push(y.publishAll(v).then((m) => void (h = m)));
  }
  return await Promise.all(g), y.closeAll(), {
    profilePublished: f !== null && Z(f) > 0,
    relayListAcknowledgedCount: p !== null ? Z(p) : 0,
    dmRelayListAcknowledgedCount: h !== null ? Z(h) : 0,
    profileSkippedExisting: c,
    relayListSkippedExisting: l,
    dmRelayListSkippedExisting: d
  };
}
async function Et(e, t, o) {
  const n = o.minAcks ?? 2, r = o.minReadbacks ?? 2, s = (d) => !(o.uncounted ?? cn).includes(d.relayUrl), a = await e.publishAll(t, o.timeoutMs), i = Z(a.filter(s)), l = (await e.queryQuorum({ kinds: [ue], authors: [t.pubkey], "#d": [o.dTag], limit: 5 }, o.timeoutMs)).outcomes.filter((d) => s(d) && d.events.some((y) => y.id === t.id)).length;
  return {
    acknowledgedCount: i,
    readbackVerifiedCount: l,
    success: i >= n && l >= r
  };
}
function Ul(e) {
  return _e(`bitlogin|password-capsule|v1|${e}|30078|bitlogin:password:v1`);
}
function $l(e) {
  return _e(`bitlogin|recovery-capsule|v1|${e}|30078|bitlogin:recovery:v1`);
}
async function ha(e, t, o) {
  const n = Wh(e), r = qh(n), s = await vl(t, r, o);
  return {
    version: 1,
    algorithm: "aes-256-gcm",
    nonce: re(s.nonce),
    ciphertext: re(s.ciphertext)
  };
}
async function wa(e, t, o) {
  if (e.version !== 1 || e.algorithm !== "aes-256-gcm")
    throw new Error(`Unsupported capsule envelope version/algorithm: ${e.version}/${e.algorithm}`);
  const n = de(e.nonce), r = de(e.ciphertext), s = await ml(t, n, r, o), a = Gh(s);
  return JSON.parse(Js(a));
}
class pa extends Error {
  constructor(t) {
    super(t), this.name = "CapsuleValidationError";
  }
}
const Ww = 1e6, Jw = /^[0-9a-f]{64}$/u;
function Y(e, t) {
  if (!e)
    throw new pa(t);
}
function Ur(e) {
  return typeof e == "string" && Jw.test(e);
}
function Bl(e) {
  Y(Array.isArray(e), "vault_relay_hints must be an array (§12.4.7).");
  for (const t of e)
    Y(typeof t == "string", "Each relay hint must be a string (§12.4.7)."), Y(sn(t), `Relay URL must use secure WebSockets, except for an explicit loopback development endpoint (§12.4.7): ${t}`);
}
function Fl(e) {
  Y(typeof e == "string", "account_id must be a string (§12.4.2).");
  let t;
  try {
    t = de(e);
  } catch {
    throw new pa("account_id is not valid base64url (§12.4.2).");
  }
  Y(t.length === 16, "account_id must decode to exactly 128 bits (§12.4.2).");
}
function ql(e, t) {
  Y(typeof e == "string", "operational_private_key must be a string (§12.4.3).");
  const o = de(e);
  Y(o.length === 32, "operational_private_key must be exactly 32 bytes (§12.4.3)."), Y(js(o), "operational_private_key is not a valid secp256k1 scalar (§12.4.3)."), Y(Ur(t), "operational_public_key must be lowercase 64-char hex (§12.4.4).");
  const n = _(o);
  Y(n === t, "operational_public_key does not match the derived public key (§12.4.4).");
}
function $r(e, t) {
  Y(typeof t == "string", `${e} must be a string (§CV5.2).`);
  let o;
  try {
    o = de(t);
  } catch {
    throw new pa(`${e} is not valid base64url (§CV5.2).`);
  }
  Y(o.length === 32, `${e} must decode to exactly 32 bytes (§CV5.2).`);
}
function jw(e) {
  const t = e.connection_vault_root, o = e.vault_sudo_key;
  t === void 0 && o === void 0 || (Y(t !== void 0 && o !== void 0, "connection_vault_root and vault_sudo_key must appear together (§CV5.2)."), $r("connection_vault_root", t), $r("vault_sudo_key", o));
}
function Hw(e) {
  const t = e.connection_vault_root, o = e.vault_sudo_key;
  t === void 0 && o === void 0 || (Y(t !== void 0, "vault_sudo_key cannot appear without connection_vault_root (§CV5.2)."), $r("connection_vault_root", t), o !== void 0 && $r("vault_sudo_key", o));
}
function Gl(e, t) {
  Y(Number.isInteger(e) && e >= 0 && e <= Ww, `${t} is out of supported bounds (§12.4.8).`);
}
function Yw(e) {
  Y(e.schema === eo, `Unsupported or unknown schema: ${String(e.schema)} (§12.4.1)`), Fl(e.account_id), Gl(e.generation, "generation"), ql(e.operational_private_key, e.operational_public_key), Y(Ur(e.recovery_public_key), "recovery_public_key must be lowercase 64-char hex (§12.4.5)."), Bl(e.vault_relay_hints), Hw(e);
  const t = e.recovery_capsule_event;
  Y(!!t && typeof t == "object", "recovery_capsule_event must be present (§12.4.6)."), Y(C(t), "Embedded recovery_capsule_event has an invalid event id or signature (§12.4.6)."), Y(t.pubkey === e.recovery_public_key, "Embedded recovery_capsule_event author does not match recovery_public_key (§12.4.5).");
}
function Qw(e) {
  Y(e.schema === Zr, `Unsupported or unknown schema: ${String(e.schema)} (§12.4.1)`), Fl(e.account_id), Gl(e.recovery_generation, "recovery_generation"), Y(e.previous_recovery_event_id === null || Ur(e.previous_recovery_event_id), "previous_recovery_event_id must be null or lowercase 64-char hex (§12.3)."), ql(e.operational_private_key, e.operational_public_key), Y(Ur(e.recovery_public_key), "recovery_public_key must be lowercase 64-char hex."), Bl(e.vault_relay_hints), jw(e);
}
function zw(e) {
  const t = /* @__PURE__ */ new Map();
  for (const n of e) {
    const r = t.get(n.recoveryGeneration);
    if (r && r.eventId !== n.eventId)
      return {
        consistent: !1,
        warning: `Two different recovery capsules both claim generation ${n.recoveryGeneration}: possible fork, replay, or relay misbehavior.`
      };
    t.set(n.recoveryGeneration, n);
  }
  const o = [...e].sort((n, r) => n.recoveryGeneration - r.recoveryGeneration);
  for (let n = 1; n < o.length; n++) {
    const r = o[n];
    if (r.previousRecoveryEventId === null)
      return {
        consistent: !1,
        warning: `Generation ${r.recoveryGeneration} has a null previous-event link but is not the first generation.`
      };
    const s = t.get(r.recoveryGeneration - 1);
    if (!s)
      return {
        consistent: !1,
        warning: `Recovery generation ${r.recoveryGeneration - 1} is missing, so the chain up to generation ${r.recoveryGeneration} cannot be verified.`
      };
    if (r.previousRecoveryEventId !== s.eventId)
      return {
        consistent: !1,
        warning: `Recovery generation chain is broken between generation ${r.recoveryGeneration - 1} and ${r.recoveryGeneration}: possible replay or relay misbehavior.`
      };
  }
  return { consistent: !0 };
}
async function ga(e) {
  const t = _(e.locatorPrivateKey), o = await ha(e.payload, e.capsuleKey, Ul(t));
  return pe({
    pubkey: t,
    created_at: e.payload.created_at,
    kind: ue,
    tags: [["d", on]],
    content: JSON.stringify(o)
  }, e.locatorPrivateKey);
}
function Xw(e) {
  const t = _(e.oldLocatorPrivateKey);
  return pe({
    pubkey: t,
    created_at: e.createdAt,
    kind: ue,
    tags: [["d", on]],
    content: ""
  }, e.oldLocatorPrivateKey);
}
async function Zw(e, t) {
  if (!C(e))
    throw new Error("Credential capsule event has an invalid id or signature.");
  const o = JSON.parse(e.content), n = await wa(o, t, Ul(e.pubkey));
  return Yw(n), n;
}
async function va(e) {
  const t = _(e.recoveryPrivateKey), o = await ha(e.payload, e.capsuleKey, $l(t));
  return pe({
    pubkey: t,
    created_at: e.payload.created_at,
    kind: ue,
    tags: [["d", Gn]],
    content: JSON.stringify(o)
  }, e.recoveryPrivateKey);
}
async function Vl(e, t) {
  if (!C(e))
    throw new Error("Recovery capsule event has an invalid id or signature.");
  const o = JSON.parse(e.content), n = await wa(o, t, $l(e.pubkey));
  return Qw(n), n;
}
function ep(e) {
  return e.responded ? "answered" : /connecting to relay|Not connected to relay|Not waited for/u.test(e.error ?? "") ? "not-asked" : "slow";
}
function Io(e, t, o) {
  const n = /* @__PURE__ */ new Map();
  for (const r of e)
    r.pubkey === t && r.kind === ue && lt(r, "d") === o && C(r) && n.set(r.id, r);
  return [...n.values()].sort((r, s) => s.created_at - r.created_at);
}
async function Wl(e, t, o, n, r) {
  const s = await e.queryQuorum({ kinds: [ue], authors: [t], "#d": [o], limit: 5 }, r), a = s.outcomes.flatMap((f) => f.events), i = Io(a, t, o), c = [];
  for (const f of i)
    try {
      const p = await n(f);
      c.push({ event: f, payload: p });
    } catch (p) {
      c.push({ event: f, payload: null, error: p.message });
    }
  const l = c.find((f) => f.payload !== null) ?? null, d = s.outcomes.map((f) => ({
    responded: f.responded,
    events: Io(f.events, t, o)
  })).filter((f) => f.responded && f.events.length > 0).map((f) => f.events[0].id), y = new Set(d).size > 1;
  return {
    quorumMet: s.quorumMet,
    respondedCount: s.respondedCount,
    totalCount: s.totalCount,
    candidates: c,
    best: l,
    relayDisagreement: y,
    relays: s.outcomes.map((f) => ({ relayUrl: f.relayUrl, state: ep(f), held: Io(f.events, t, o).length }))
  };
}
async function Yt(e, t, o, n = 8e3) {
  return Wl(e, t, on, (r) => Zw(r, o), n);
}
async function us(e, t, o, n = 8e3) {
  return Wl(e, t, Gn, (r) => Vl(r, o), n);
}
function tp(e) {
  const t = e.filter((o) => o.payload !== null);
  return t.length < 2 ? { consistent: !0 } : zw(t.map((o) => ({
    eventId: o.event.id,
    recoveryGeneration: o.payload.recovery_generation,
    previousRecoveryEventId: o.payload.previous_recovery_event_id
  })));
}
const np = 5e3;
async function Jl(e, t, o, n = np, r = oo) {
  const s = [...new Set(t)], a = s.filter((h) => !r.includes(h)), i = a.length > 0 ? a : s;
  let c = await e(i, o);
  if (c.best || c.candidates.length > 0)
    return c;
  const l = s.filter((h) => !i.includes(h));
  if (l.length > 0) {
    const h = await e(l, o), g = { respondedCount: c.respondedCount + h.respondedCount, totalCount: c.totalCount + h.totalCount, relays: [...c.relays, ...h.relays] };
    if (h.best || h.candidates.length > 0)
      return { ...h, ...g, quorumMet: !0 };
    c = { ...c, ...g };
  }
  const d = c.relays.filter((h) => h.state === "slow").map((h) => h.relayUrl);
  let y = c, f = 0;
  if (d.length > 0) {
    const h = await e(d, n);
    if (h.best || h.candidates.length > 0)
      return { ...h, quorumMet: !0, respondedCount: c.respondedCount + h.respondedCount, totalCount: c.totalCount, relays: [...c.relays.filter((g) => g.state !== "slow"), ...h.relays] };
    f = h.relays.filter((g) => g.state !== "answered").length, y = { ...c, respondedCount: c.respondedCount + h.respondedCount, relays: [...c.relays.filter((g) => g.state !== "slow"), ...h.relays] };
  }
  if (f > 0)
    throw new Gi("slow");
  const p = y.relays.filter((h) => h.state !== "answered").length;
  if (p > 0)
    throw new Gi("unreached", p);
  return { ...y, quorumMet: !0 };
}
async function rp(e, t, o) {
  const n = lt(t, "d") ?? "", r = new F(e, { atOnce: la });
  try {
    const s = await r.queryQuorum({ kinds: [t.kind], authors: [t.pubkey], "#d": [n], limit: 5 }, o), a = [], i = /* @__PURE__ */ new Map();
    for (const c of s.outcomes) {
      const l = c.events.filter((d) => d.kind === t.kind && d.pubkey === t.pubkey && lt(d, "d") === n);
      c.responded ? l.some((d) => d.id !== t.id) ? i.set(c.relayUrl, "held back: it holds another record at this address") : a.push(c.relayUrl) : i.set(c.relayUrl, "held back: it didn't answer what it holds at this address");
    }
    return { ok: a, heldBack: i };
  } finally {
    r.closeAll();
  }
}
async function jl(e) {
  const t = [...new Set(e.relayUrls)], o = async (l, d = t) => {
    if (d.length === 0)
      return /* @__PURE__ */ new Map();
    const y = new F(d, { atOnce: la });
    try {
      const f = await y.publishAll(l, e.timeoutMs);
      return new Map(f.map((p) => [
        p.relayUrl,
        { ok: p.result.ok, message: p.result.message ?? "" }
      ]));
    } finally {
      y.closeAll();
    }
  }, n = await rp(t, e.credentialEvent, e.timeoutMs), r = await o(e.credentialEvent, n.ok), s = await o(e.recoveryEvent), a = new Map(r);
  for (const [l, d] of n.heldBack)
    a.set(l, { ok: !1, message: d });
  const i = { ok: !1, message: "no reply" }, c = t.map((l) => ({
    relayUrl: l,
    credential: a.get(l) ?? i,
    recovery: s.get(l) ?? i
  }));
  return {
    credentialAcknowledgedCount: c.filter((l) => l.credential.ok).length,
    recoveryAcknowledgedCount: c.filter((l) => l.recovery.ok).length,
    relaysTried: c.length,
    relays: c
  };
}
function op(e) {
  const t = lt(e, "d");
  if (e.kind !== ue || t === void 0 || !C(e))
    throw new Error("This session's capsule event is not a valid capsule.");
  return { pubkey: e.pubkey, dTag: t };
}
function sp(e, t, o) {
  const n = e.filter((s) => s.pubkey === o.pubkey && s.kind === ue && lt(s, "d") === o.dTag && C(s));
  return n.some((s) => s.id === t.id) ? "current" : n.length === 0 ? "missing" : Math.max(...n.map((s) => s.created_at)) >= t.created_at ? "newer" : "older";
}
async function Vi(e, t, o) {
  const n = op(t), r = new F(e, { atOnce: la });
  try {
    const s = await r.queryQuorum({
      kinds: [ue],
      authors: [n.pubkey],
      "#d": [n.dTag],
      limit: 5
    }, o);
    return new Map(s.outcomes.map((a) => [
      a.relayUrl,
      a.responded ? { status: sp(a.events, t, n) } : { status: "unreachable", error: a.error }
    ]));
  } finally {
    r.closeAll();
  }
}
async function ap(e) {
  const t = [...new Set(e.relayUrls)], o = await Vi(t, e.credentialEvent, e.timeoutMs), n = await Vi(t, e.recoveryEvent, e.timeoutMs), r = t.map((s) => {
    const a = o.get(s) ?? { status: "unreachable" }, i = n.get(s) ?? { status: "unreachable" }, c = a.error ?? i.error;
    return {
      relayUrl: s,
      credential: a.status,
      recovery: i.status,
      ...c ? { error: c } : {}
    };
  });
  return {
    relays: r,
    totalCount: r.length,
    reachableCount: r.filter((s) => s.credential !== "unreachable" && s.recovery !== "unreachable").length,
    credentialCurrentCount: r.filter((s) => s.credential === "current").length,
    recoveryCurrentCount: r.filter((s) => s.recovery === "current").length,
    checkedAt: e.now ?? Math.floor(Date.now() / 1e3)
  };
}
const ma = Pf.id, Qt = "aes-256-gcm-v1", zt = "bitlogin-bip39-hkdf-v1", Hl = "bitlogin-recovery-hkdf-v1", ip = 4, cp = 64;
function Xt(e) {
  return [...new Set(e)].filter((t) => t.length <= cp).slice(0, ip);
}
function Zt(e) {
  return e ? { everyday_derivation: Hl } : {};
}
function Yl(e) {
  return e.protocol?.everyday_derivation === Hl;
}
const lp = 5e3;
async function ba(e) {
  const t = [...new Set(e.urls)], o = await e.read(t, e.timeoutMs), n = o.relays.filter((c) => c.state === "answered").map((c) => c.relayUrl);
  if (o.candidates.length > 0)
    return { state: "taken", result: o, answeredUrls: n };
  const r = e.uncounted ?? cn, s = o.relays.filter((c) => c.state === "slow" && !r.includes(c.relayUrl)).map((c) => c.relayUrl);
  if (s.length > 0) {
    const c = await e.read(s, e.slowWaitMs ?? lp);
    if (c.candidates.length > 0)
      return { state: "taken", result: c, answeredUrls: [...n, ...c.relays.filter((l) => l.state === "answered").map((l) => l.relayUrl)] };
    if (c.relays.some((l) => l.state !== "answered"))
      return { state: "unchecked", why: "slow", answered: n.length, of: t.length };
    n.push(...s);
  }
  const a = (c) => c.filter((l) => !r.includes(l)).length, i = a(t);
  return a(n) === 0 || a(n) < Math.ceil(i / 2) ? { state: "unchecked", why: "too-few", answered: a(n), of: i } : { state: "free", writeUrls: n };
}
const ka = {
  slow: "a vault relay that connected didn't finish answering, and it may hold an account",
  "too-few": "too few vault relays answered"
};
async function Ql(e) {
  const t = to(e.loginName), o = e.now ?? Math.floor(Date.now() / 1e3), { locatorPrivateKey: n, capsuleKey: r } = await xn(e.password, t);
  try {
    const s = _(n), a = await ba({
      urls: e.vaultRelayUrls,
      timeoutMs: e.timeoutMs,
      read: async (E, S) => {
        const k = new F(E, { authPrivateKey: n });
        try {
          return await Yt(k, s, r, S);
        } finally {
          k.closeAll();
        }
      }
    });
    if (a.state === "taken")
      throw new Dl();
    if (a.state === "unchecked")
      throw new Ue(`Couldn't check that this login name and password are free: ${ka[a.why]}. Nothing was registered. Try again in a moment.`);
    const i = bt(a.writeUrls), c = e.everydayPrivateKey !== void 0;
    if (c && !js(e.everydayPrivateKey))
      throw new Ue("The provided key is not a valid secp256k1 private key.");
    if (e.recoveryPhrase !== void 0 && (c || !Vn(Lr(e.recoveryPhrase))))
      throw new Ue("That recovery phrase can't make this account.");
    const l = e.recoveryPhrase !== void 0 ? Lr(e.recoveryPhrase) : Pl(Yc()), d = await ro(l);
    let y, f, p;
    try {
      ({ recoveryPrivateKey: y, capsuleKey: f } = da(d)), p = c ? e.everydayPrivateKey : ao(d);
    } finally {
      b(d);
    }
    const h = !c, g = le(32), v = le(32);
    let m = !1;
    try {
      const E = _(y), S = _(p), k = re(Qc()), O = {
        schema: Zr,
        account_id: k,
        recovery_generation: 0,
        previous_recovery_event_id: null,
        operational_private_key: re(p),
        operational_public_key: S,
        recovery_public_key: E,
        connection_vault_root: re(g),
        vault_sudo_key: re(v),
        created_at: o,
        vault_relay_hints: Xt(e.vaultRelayUrls),
        protocol: {
          capsule_encryption: Qt,
          recovery_derivation: zt,
          ...Zt(h)
        }
      }, N = await va({
        recoveryPrivateKey: y,
        capsuleKey: f,
        payload: O
      }), I = new F(bt(e.vaultRelayUrls), {
        authPrivateKey: y
      });
      let x;
      try {
        x = await Et(I, N, {
          dTag: Gn,
          minAcks: e.minAcknowledgements,
          timeoutMs: e.timeoutMs
        });
      } finally {
        I.closeAll();
      }
      if (!x.success)
        throw new Ue("The recovery capsule did not reach the required relay acknowledgement and readback quorum. No login credential was published. Please retry, or add more vault relays.");
      const q = {
        schema: eo,
        account_id: k,
        generation: 0,
        operational_private_key: re(p),
        operational_public_key: S,
        recovery_public_key: E,
        recovery_capsule_event: N,
        connection_vault_root: re(g),
        created_at: o,
        vault_relay_hints: Xt(e.vaultRelayUrls),
        protocol: {
          password_kdf: ma,
          capsule_encryption: Qt,
          recovery_derivation: zt,
          ...Zt(h)
        }
      }, M = await ga({
        locatorPrivateKey: n,
        capsuleKey: r,
        payload: q
      }), U = new F(i, {
        authPrivateKey: n
      });
      let oe;
      try {
        oe = await Et(U, M, {
          dTag: on,
          minAcks: e.minAcknowledgements,
          timeoutMs: e.timeoutMs
        });
      } finally {
        U.closeAll();
      }
      if (!oe.success)
        throw new Ue("Registration did not reach the required credential acknowledgement and readback quorum. Please retry, or add more vault relays.");
      return m = !0, {
        normalizedLoginName: t,
        recoveryPhrase: l,
        everydayPrivateKey: p,
        everydayPublicKey: S,
        recoveryPublicKey: E,
        locatorPublicKey: s,
        accountId: k,
        imported: c,
        everydayKeyDerived: h,
        connectionVaultRoot: g,
        vaultSudoKey: v,
        credentialEvent: M,
        recoveryEvent: N,
        credentialPublish: oe,
        recoveryPublish: x
      };
    } finally {
      b(y, f), m || (c || b(p), b(g, v));
    }
  } finally {
    b(n, r);
  }
}
async function up(e) {
  const { nsecOrHex: t, ...o } = e, n = zl(t);
  return Ql({ ...o, everydayPrivateKey: n });
}
function zl(e) {
  const t = e.trim();
  let o;
  if (t.startsWith("nsec1"))
    o = ty(t);
  else if (/^[0-9a-fA-F]{64}$/u.test(t))
    o = Cn(t.toLowerCase());
  else
    throw new Ue("Enter a valid nsec (nsec1…) or a 64-character hex private key.");
  if (!js(o))
    throw new Ue("The provided key is not a valid secp256k1 private key.");
  return o;
}
class Ea {
  map = /* @__PURE__ */ new Map();
  async get(t) {
    return this.map.get(t);
  }
  async set(t, o) {
    this.map.set(t, o);
  }
  async delete(t) {
    this.map.delete(t);
  }
}
async function dp(e) {
  const t = to(e.loginName), { locatorPrivateKey: o, capsuleKey: n } = await xn(e.password, t), r = _(o), s = new F(e.vaultRelayUrls, {
    authPrivateKey: o
  });
  try {
    const a = await Jl(async (p, h) => {
      if (p.length === e.vaultRelayUrls.length)
        return Yt(s, r, n, h);
      const g = new F(p, { authPrivateKey: o });
      try {
        return await Yt(g, r, n, h);
      } finally {
        g.closeAll();
      }
    }, e.vaultRelayUrls, e.timeoutMs);
    if (!a.quorumMet)
      throw new kt("quorum-not-met");
    if (!a.best)
      throw new kt(a.candidates.length > 0 ? "no-valid-candidate" : "no-matching-event");
    const i = a.best.payload, c = e.store ?? new Ea(), l = await fa(c, i.operational_public_key), d = i.generation < l.generation;
    if (d && !e.acknowledgeRollback)
      throw new Ll(l.generation, i.generation);
    const y = d ? `This device previously saw credential generation ${l.generation}, but the accepted capsule is generation ${i.generation}. Relays may be serving stale data, or an old capsule is being replayed.` : void 0;
    await xl(c, i.operational_public_key, {
      generation: i.generation
    });
    const f = a.relayDisagreement ? 'Configured relays returned different credential capsules as "latest" for this account. Some relays may be stale, censored, or malicious.' : void 0;
    return {
      everydayPrivateKey: de(i.operational_private_key),
      everydayPublicKey: i.operational_public_key,
      recoveryPublicKey: i.recovery_public_key,
      accountId: i.account_id,
      generation: i.generation,
      everydayKeyDerived: Yl(i),
      credentialEvent: a.best.event,
      recoveryCapsuleEvent: i.recovery_capsule_event,
      connectionVaultRoot: i.connection_vault_root ? de(i.connection_vault_root) : void 0,
      rollbackWarning: y,
      relayDisagreementWarning: f
    };
  } finally {
    s.closeAll();
  }
}
function Wi(e) {
  return e.filter((t) => C(t)).sort((t, o) => o.created_at - t.created_at)[0];
}
async function yp(e) {
  if (!Vn(e.phrase))
    throw new ot("This does not look like a valid 12-word BitLogin recovery phrase.");
  const t = await ro(e.phrase), { recoveryPrivateKey: o, capsuleKey: n } = da(t), r = ao(t), s = _(r);
  b(t, r);
  const a = _(o), i = new F(e.vaultRelayUrls, {
    authPrivateKey: o
  });
  let c;
  try {
    const g = async (v, m) => {
      if (v.length === e.vaultRelayUrls.length)
        return us(i, a, n, m);
      const E = new F(v, { authPrivateKey: o });
      try {
        return await us(E, a, n, m);
      } finally {
        E.closeAll();
      }
    };
    c = e.offlineRecoveryCapsuleEvents?.length ? await g(e.vaultRelayUrls, e.timeoutMs) : await Jl(g, e.vaultRelayUrls, e.timeoutMs);
  } finally {
    i.closeAll();
  }
  if (e.offlineRecoveryCapsuleEvents?.length) {
    const g = [];
    for (const S of e.offlineRecoveryCapsuleEvents)
      if (C(S))
        try {
          g.push({
            event: S,
            payload: await Vl(S, n)
          });
        } catch (k) {
          g.push({
            event: S,
            payload: null,
            error: k.message
          });
        }
    const v = /* @__PURE__ */ new Map();
    for (const S of [...c.candidates, ...g])
      v.set(S.event.id, S);
    const m = [...v.values()].sort((S, k) => k.event.created_at - S.event.created_at), E = m.find((S) => S.payload !== null) ?? null;
    c = {
      ...c,
      candidates: m,
      best: E,
      quorumMet: c.quorumMet || E !== null
    };
  }
  if (!c.quorumMet)
    throw new kt("quorum-not-met");
  if (!c.best)
    throw new kt(c.candidates.length > 0 ? "no-valid-candidate" : "no-matching-event");
  const l = c.best.payload, d = tp(c.candidates), y = de(l.operational_private_key), f = l.operational_public_key, { generalRelays: p, dmRelays: h } = await Xl(f, [...e.discoveryRelayUrls, ...l.vault_relay_hints], e.timeoutMs);
  return {
    everydayPrivateKey: y,
    everydayPublicKey: f,
    recoveryPrivateKey: o,
    recoveryPublicKey: a,
    recoveryCapsuleKey: n,
    accountId: l.account_id,
    currentRecoveryEvent: c.best.event,
    currentRecoveryPayload: l,
    generalRelays: p,
    dmRelays: h,
    chainWarning: d.consistent ? void 0 : d.warning,
    everydayKeyDerived: f === s
  };
}
async function Xl(e, t, o) {
  const n = new F([...new Set(t)]);
  let r = [], s = [];
  try {
    const a = await n.queryQuorum({ kinds: [Mn], authors: [e], limit: 5 }, o), i = Wi(a.outcomes.flatMap((d) => d.events));
    i && (r = qw(i));
    const c = await n.queryQuorum({ kinds: [Xs], authors: [e], limit: 5 }, o), l = Wi(c.outcomes.flatMap((d) => d.events));
    l && (s = Gw(l));
  } finally {
    n.closeAll();
  }
  return { generalRelays: r, dmRelays: s };
}
async function Zl(e) {
  if (!Vn(e))
    throw new ot("This does not look like a valid 12-word BitLogin recovery phrase.");
  const t = await ro(e);
  try {
    const { recoveryPrivateKey: o, capsuleKey: n } = da(t), r = ao(t);
    return {
      recoveryPrivateKey: o,
      recoveryPublicKey: _(o),
      capsuleKey: n,
      everydayPrivateKey: r,
      everydayPublicKey: _(r)
    };
  } finally {
    b(t);
  }
}
async function eu(e, t, o) {
  const n = new F(t, {
    authPrivateKey: e.recoveryPrivateKey
  });
  let r;
  try {
    r = await us(n, e.recoveryPublicKey, e.capsuleKey, o);
  } finally {
    n.closeAll();
  }
  if (!r.quorumMet)
    throw new kt("quorum-not-met");
  if (r.best)
    throw new ot("This account's recovery capsule is still on the relays. Use normal recovery instead of a rebuild.");
  return r.candidates.length > 0 ? Math.max(...r.candidates.map((s) => s.event.created_at)) : null;
}
async function fp(e) {
  const t = await Zl(e.phrase);
  try {
    await eu(t, e.vaultRelayUrls, e.timeoutMs);
    const o = new F([
      .../* @__PURE__ */ new Set([...e.discoveryRelayUrls, ...e.vaultRelayUrls])
    ]);
    try {
      const r = (await o.queryQuorum({
        kinds: [Or, Mn],
        authors: [t.everydayPublicKey],
        limit: 10
      }, e.timeoutMs)).outcomes.flatMap((s) => s.events).filter((s) => s.pubkey === t.everydayPublicKey && C(s));
      return {
        everydayPublicKey: t.everydayPublicKey,
        profileFound: r.some((s) => s.kind === Or),
        relayListFound: r.some((s) => s.kind === Mn)
      };
    } finally {
      o.closeAll();
    }
  } finally {
    b(t.recoveryPrivateKey, t.capsuleKey, t.everydayPrivateKey);
  }
}
async function hp(e) {
  const t = e.now ?? Math.floor(Date.now() / 1e3), o = await Zl(e.phrase);
  let n = !1;
  try {
    const r = await eu(o, e.vaultRelayUrls, e.timeoutMs), s = {
      schema: Zr,
      account_id: re(Qc()),
      recovery_generation: 0,
      previous_recovery_event_id: null,
      operational_private_key: re(o.everydayPrivateKey),
      operational_public_key: o.everydayPublicKey,
      recovery_public_key: o.recoveryPublicKey,
      connection_vault_root: re(le(32)),
      vault_sudo_key: re(le(32)),
      created_at: r === null ? t : Un(r, t),
      vault_relay_hints: Xt(e.vaultRelayUrls),
      protocol: {
        capsule_encryption: Qt,
        recovery_derivation: zt,
        ...Zt(!0)
      }
    }, a = await va({
      recoveryPrivateKey: o.recoveryPrivateKey,
      capsuleKey: o.capsuleKey,
      payload: s
    }), i = new F(e.vaultRelayUrls, {
      authPrivateKey: o.recoveryPrivateKey
    });
    let c;
    try {
      c = await Et(i, a, {
        dTag: Gn,
        minAcks: e.minAcknowledgements,
        timeoutMs: e.timeoutMs
      });
    } finally {
      i.closeAll();
    }
    if (!c.success)
      throw new ot("Could not publish the rebuilt recovery capsule to enough relays. Nothing else was changed; please retry.");
    const { generalRelays: l, dmRelays: d } = await Xl(o.everydayPublicKey, [...e.discoveryRelayUrls, ...e.vaultRelayUrls], e.timeoutMs);
    return n = !0, {
      everydayPrivateKey: o.everydayPrivateKey,
      everydayPublicKey: o.everydayPublicKey,
      recoveryPrivateKey: o.recoveryPrivateKey,
      recoveryPublicKey: o.recoveryPublicKey,
      recoveryCapsuleKey: o.capsuleKey,
      accountId: s.account_id,
      currentRecoveryEvent: a,
      currentRecoveryPayload: s,
      generalRelays: l,
      dmRelays: d,
      everydayKeyDerived: !0
    };
  } finally {
    n || b(o.recoveryPrivateKey, o.capsuleKey, o.everydayPrivateKey);
  }
}
async function wp(e) {
  const t = e.now ?? Math.floor(Date.now() / 1e3), o = to(e.newLoginName), { recovered: n } = e, r = n.currentRecoveryPayload.connection_vault_root !== void 0 ? {
    connection_vault_root: n.currentRecoveryPayload.connection_vault_root,
    vault_sudo_key: n.currentRecoveryPayload.vault_sudo_key
  } : {}, s = n.currentRecoveryPayload.connection_vault_root !== void 0 ? {
    connection_vault_root: n.currentRecoveryPayload.connection_vault_root
  } : {}, { locatorPrivateKey: a, capsuleKey: i } = await xn(e.newPassword, o);
  try {
    const c = _(a), l = await ba({
      urls: e.vaultRelayUrls,
      timeoutMs: e.timeoutMs,
      read: async (k, O) => {
        const N = new F(k, { authPrivateKey: a });
        try {
          return await Yt(N, c, i, O);
        } finally {
          N.closeAll();
        }
      }
    });
    if (l.state === "unchecked")
      throw new ot(`Couldn't check that this login name and password are free: ${ka[l.why]}. Nothing was changed. Try again in a moment.`);
    let d;
    if (l.state === "taken") {
      const k = l.result.best?.payload ?? null;
      if (!(k !== null && k.account_id === n.accountId && k.operational_public_key === n.everydayPublicKey && k.recovery_public_key === n.recoveryPublicKey && k.generation === 0 && k.recovery_capsule_event.id === n.currentRecoveryEvent.id))
        throw new ot("Another account is already registered with that login name and password. Pick a different one.");
      d = l.answeredUrls;
    } else
      d = bt(l.writeUrls, e.notWrittenTo);
    const y = n.currentRecoveryPayload.recovery_generation + 1, f = {
      schema: Zr,
      account_id: n.accountId,
      recovery_generation: y,
      previous_recovery_event_id: n.currentRecoveryEvent.id,
      operational_private_key: re(n.everydayPrivateKey),
      operational_public_key: n.everydayPublicKey,
      recovery_public_key: n.recoveryPublicKey,
      ...r,
      created_at: Un(n.currentRecoveryEvent.created_at, t),
      vault_relay_hints: Xt(e.vaultRelayUrls),
      protocol: {
        capsule_encryption: Qt,
        recovery_derivation: zt,
        ...Zt(n.everydayKeyDerived)
      }
    }, p = await va({
      recoveryPrivateKey: n.recoveryPrivateKey,
      capsuleKey: n.recoveryCapsuleKey,
      payload: f
    }), h = new F(e.vaultRelayUrls, {
      authPrivateKey: n.recoveryPrivateKey
    });
    let g;
    try {
      g = await Et(h, p, {
        dTag: Gn,
        minAcks: e.minAcknowledgements,
        timeoutMs: e.timeoutMs
      });
    } finally {
      h.closeAll();
    }
    if (!g.success)
      throw new ot("Could not publish the refreshed recovery capsule to enough relays. No new credential was published; please retry.");
    n.currentRecoveryEvent = p, n.currentRecoveryPayload = f;
    const v = {
      schema: eo,
      account_id: n.accountId,
      generation: 0,
      operational_private_key: re(n.everydayPrivateKey),
      operational_public_key: n.everydayPublicKey,
      recovery_public_key: n.recoveryPublicKey,
      recovery_capsule_event: p,
      ...s,
      // A retry may be repairing a credential that reached only one relay.
      // It must replace that partial event deterministically on every relay.
      created_at: l.state === "taken" && l.result.best ? Un(l.result.best.event.created_at, t) : t,
      vault_relay_hints: Xt(e.vaultRelayUrls),
      protocol: {
        password_kdf: ma,
        capsule_encryption: Qt,
        recovery_derivation: zt,
        ...Zt(n.everydayKeyDerived)
      }
    }, m = await ga({
      locatorPrivateKey: a,
      capsuleKey: i,
      payload: v
    }), E = new F(d, {
      authPrivateKey: a
    });
    let S;
    try {
      S = await Et(E, m, {
        dTag: on,
        minAcks: e.minAcknowledgements,
        timeoutMs: e.timeoutMs
      });
    } finally {
      E.closeAll();
    }
    if (!S.success)
      throw new ot("Could not publish the new credential capsule to enough relays. Please retry.");
    return e.store && await Uw(e.store, n.everydayPublicKey, {
      generation: 0,
      recoveryGeneration: y
    }), {
      normalizedLoginName: o,
      locatorPublicKey: c,
      credentialEvent: m,
      refreshedRecoveryEvent: p,
      credentialPublish: S,
      recoveryPublish: g
    };
  } finally {
    b(a, i);
  }
}
async function pp(e) {
  const t = e.now ?? Math.floor(Date.now() / 1e3), o = to(e.loginName), n = await xn(e.oldPassword, o), r = _(n.locatorPrivateKey), s = [...cn, ...e.uncounted ?? []], a = new F(e.vaultRelayUrls, {
    extras: s,
    authPrivateKey: n.locatorPrivateKey
  });
  let i;
  try {
    i = await Yt(a, r, n.capsuleKey, e.timeoutMs);
  } finally {
    a.closeAll();
  }
  if (!i.quorumMet)
    throw new kt("quorum-not-met");
  if (!i.best)
    throw new kt(i.candidates.length > 0 ? "no-valid-candidate" : "no-matching-event");
  const c = i.best.payload, l = i.best.event;
  if (e.expectPublicKey !== void 0 && c.operational_public_key !== e.expectPublicKey)
    throw new Ue("That login name and password belong to another account. Nothing was changed.");
  const d = e.store ?? new Ea(), y = await fa(d, c.operational_public_key);
  if (c.generation < y.generation && !e.acknowledgeRollback)
    throw new Ll(y.generation, c.generation);
  const f = await xn(e.newPassword, o), p = _(f.locatorPrivateKey), h = await ba({
    urls: e.vaultRelayUrls,
    uncounted: s,
    timeoutMs: e.timeoutMs,
    read: async (M, U) => {
      const oe = new F(M, { authPrivateKey: f.locatorPrivateKey, extras: s });
      try {
        return await Yt(oe, p, f.capsuleKey, U);
      } finally {
        oe.closeAll();
      }
    }
  });
  if (h.state === "taken")
    throw new Dl("Another account is already registered with this login name and the new password you chose. Pick a different new password.");
  if (h.state === "unchecked")
    throw new Ue(`Couldn't check that the new password is free under this login name: ${ka[h.why]}. Your password wasn't changed. Try again in a moment.`);
  const g = bt(h.writeUrls, e.notWrittenTo), v = c.generation + 1, m = {
    schema: eo,
    account_id: c.account_id,
    generation: v,
    operational_private_key: c.operational_private_key,
    operational_public_key: c.operational_public_key,
    recovery_public_key: c.recovery_public_key,
    recovery_capsule_event: c.recovery_capsule_event,
    // Carry only the session root. A legacy credential may contain the sudo
    // key, but rotation deliberately scrubs it; personal-tier access remains
    // phrase-gated through the recovery capsule.
    ...c.connection_vault_root !== void 0 ? { connection_vault_root: c.connection_vault_root } : {},
    created_at: t,
    vault_relay_hints: Xt(e.vaultRelayUrls),
    protocol: {
      password_kdf: ma,
      capsule_encryption: Qt,
      recovery_derivation: zt,
      ...Zt(Yl(c))
    }
  }, E = await ga({
    locatorPrivateKey: f.locatorPrivateKey,
    capsuleKey: f.capsuleKey,
    payload: m
  }), S = new F(g, {
    extras: s,
    authPrivateKey: f.locatorPrivateKey
  }), k = await Et(S, E, {
    dTag: on,
    minAcks: e.minAcknowledgements,
    timeoutMs: e.timeoutMs,
    uncounted: s
  });
  if (S.closeAll(), !k.success)
    throw new Ue("Your password wasn't changed: too few relays kept the new one. Your existing password still works. Please retry.");
  const O = Xw({
    oldLocatorPrivateKey: n.locatorPrivateKey,
    createdAt: Un(l.created_at, t)
  }), N = Nl({
    privateKey: n.locatorPrivateKey,
    eventIdToDelete: l.id,
    deletedEventKind: ue,
    createdAt: t
  }), I = new F([.../* @__PURE__ */ new Set([...e.vaultRelayUrls, ...e.alsoEndedAt ?? []])], {
    extras: [],
    authPrivateKey: n.locatorPrivateKey
  }), [x, q] = await Promise.all([
    I.publishAll(O, e.timeoutMs),
    I.publishAll(N, e.timeoutMs)
  ]);
  return I.closeAll(), await xl(d, c.operational_public_key, {
    generation: v
  }), {
    normalizedLoginName: o,
    oldLocatorPublicKey: r,
    newLocatorPublicKey: p,
    newGeneration: v,
    recoveryPublicKey: c.recovery_public_key,
    recoveryCapsuleEvent: c.recovery_capsule_event,
    newCredentialEvent: E,
    tombstoneEvent: O,
    deletionRequestEvent: N,
    newCredentialPublish: k,
    tombstoneAcknowledgedCount: Z(x),
    deletionAcknowledgedCount: Z(q)
  };
}
const gp = "bitlogin/connection-vault-root/v1", vp = "bitlogin/connection-vault-signing/v1", mp = "bitlogin/connection-record-encryption/v1", bp = "bitlogin/connection-vault-personal/v1", ds = "bitlogin:connection:";
function kp(e) {
  if (e.length !== 32)
    throw new Error("connection_vault_root must be exactly 32 bytes.");
  return rn(_t(gp), e);
}
function ln(e) {
  return Xr(e, vp).scalar;
}
function tu(e) {
  const t = ln(e);
  try {
    return _(t);
  } finally {
    b(t);
  }
}
function Ep(e, t) {
  if (t.length !== 32)
    throw new Error("vault_sudo_key must be exactly 32 bytes.");
  if (e.length !== 32)
    throw new Error("connection_vault_root must be exactly 32 bytes.");
  return rn(_t(bp), zr(e, t));
}
function nu(e, t) {
  const o = io(t);
  return Pt(e, zr(_e(mp), new Uint8Array([0]), o), 32);
}
function Sp() {
  return re(le(16));
}
function io(e) {
  const t = de(e);
  if (t.length !== 16)
    throw new Error("connection_id must decode to exactly 16 bytes (§CV7).");
  return t;
}
function ru(e) {
  return io(e), `${ds}${e}`;
}
function ou(e) {
  if (!e.startsWith(ds))
    return null;
  const t = e.slice(ds.length);
  try {
    return io(t), t;
  } catch {
    return null;
  }
}
class B {
  privateKey;
  publicKeyHex;
  destroyed = !1;
  constructor(t) {
    this.privateKey = t, this.publicKeyHex = _(t);
  }
  assertAlive() {
    if (this.destroyed)
      throw new Error("This signer has been destroyed (session locked or logged out).");
  }
  getPublicKey() {
    return this.assertAlive(), this.publicKeyHex;
  }
  signEvent(t) {
    return this.assertAlive(), pe({
      pubkey: this.publicKeyHex,
      created_at: t.created_at ?? Math.floor(Date.now() / 1e3),
      kind: t.kind,
      tags: t.tags ?? [],
      content: t.content
    }, this.privateKey);
  }
  nip44Encrypt(t, o) {
    return this.assertAlive(), Nr(vt(this.privateKey, t), o);
  }
  nip44Decrypt(t, o) {
    return this.assertAlive(), no(vt(this.privateKey, t), o);
  }
  /** Legacy relative to nip44Encrypt above, but still what a real NIP-07 extension exposes as
   * window.nostr.nip04.encrypt -- implemented for drop-in parity. */
  nip04Encrypt(t, o) {
    return this.assertAlive(), rw(this.privateKey, t, o);
  }
  nip04Decrypt(t, o) {
    return this.assertAlive(), sw(this.privateKey, t, o);
  }
  /** Best-practical secret wipe (§11.10, §21.4): overwrites the private key buffer in place. */
  destroy() {
    b(this.privateKey), this.destroyed = !0;
  }
}
const ys = 30078, fs = "bitlogin-relays", br = 6, kr = 60, su = 12, _p = 4, Pp = { stopped: [], added: [], left: [], at: 0 };
function Je(e) {
  if (typeof e != "string" || e.length > 200) return "";
  const t = e.trim(), o = /^[a-z][a-z0-9+.-]*:\/\//iu.test(t) ? t : `wss://${t}`;
  if (/[\s?#]/u.test(t) || !sn(o)) return "";
  const n = new URL(o);
  return `${n.protocol}//${n.host}${n.pathname.replace(/\/+$/u, "")}`;
}
const Vt = (e, t) => Array.isArray(e) ? [...new Set(e.map(Je).filter(Boolean))].slice(0, t) : [];
function Ji(e) {
  if (!e || typeof e != "object") return null;
  const t = e;
  return typeof t.at != "number" || !Number.isFinite(t.at) ? null : { stopped: Vt(t.stopped, kr), added: Vt(t.added, br), left: Vt(t.left, su), at: t.at };
}
const hs = "bitlogin:relays:v1:", au = "bitlogin:relays-seen:v1:";
async function iu({ signer: e, store: t }, o) {
  const n = e.getPublicKey();
  try {
    const r = await t.get(o + n);
    return r ? JSON.parse(e.nip44Decrypt(n, r)) : null;
  } catch {
    return null;
  }
}
const Sa = ({ signer: e, store: t }, o, n) => t.set(o + e.getPublicKey(), e.nip44Encrypt(e.getPublicKey(), JSON.stringify(n)));
async function cu(e) {
  const { signer: t, relays: o } = e, n = t.getPublicKey();
  let r = Ji(await iu(e, hs));
  const s = await o.queryQuorum({ kinds: [ys], authors: [n], "#d": [fs], limit: 2 }, 3e3).catch(() => null), a = s?.outcomes.flatMap((i) => i.events).filter((i) => i.kind === ys && i.pubkey === n && i.tags.some((c) => c[0] === "d" && c[1] === fs) && C(i)).sort((i, c) => c.created_at - i.created_at)[0];
  if (a) {
    let i = null;
    try {
      i = Ji(JSON.parse(t.nip44Decrypt(n, a.content)));
    } catch {
      i = null;
    }
    i && i.at > (r?.at ?? 0) && (r = i, await Sa(e, hs, r).catch(() => {
    }));
  }
  return { ...r ?? Pp, sure: (s?.respondedCount ?? 0) > 0 };
}
async function ji(e, t) {
  const { sure: o, ...n } = await cu(e);
  if (!o) throw new Error("No relay answered, so your choice couldn't be kept. Nothing was changed. Try again in a moment.");
  const r = Vt([...t.use ?? [], ...t.add ?? []], kr), s = Vt(t.stop, kr), a = [.../* @__PURE__ */ new Set([...n.added, ...Vt(t.add, br)])];
  if (a.length > br) throw new Error(`You can add ${br} relays of your own. Stop using one of them first.`);
  const i = Math.max(Math.floor(e.now ?? Date.now() / 1e3), Math.floor(n.at) + 1), c = {
    // One of their own that is stopped isn't asked any more, and is remembered only to end an old password there.
    stopped: [.../* @__PURE__ */ new Set([...n.stopped, ...s.filter((h) => !a.includes(h))])].filter((h) => !r.includes(h)).slice(-kr),
    added: a.filter((h) => !s.includes(h)),
    left: [.../* @__PURE__ */ new Set([...n.left, ...a.filter((h) => s.includes(h))])].filter((h) => !a.includes(h) || s.includes(h)).slice(-su),
    at: i
  }, { signer: l, relays: d } = e, y = l.getPublicKey(), f = l.signEvent({ kind: ys, created_at: i, tags: [["d", fs]], content: l.nip44Encrypt(y, JSON.stringify(c)) });
  if (Z(await d.publishAll(f, 5e3).catch(() => [])) === 0) throw new Error("No relay kept your choice. Nothing was changed. Try again in a moment.");
  return await Sa(e, hs, c), c;
}
const Ap = (e, t) => {
  const o = [.../* @__PURE__ */ new Set([...e, ...t.added])].filter((n) => !t.stopped.includes(n));
  return o.length > 0 ? o : [...e];
}, Do = (e, t) => {
  const o = (r) => Je(r) || r, n = new Set(e.map(o));
  return t.filter((r) => !n.has(o(r)));
}, Kp = (e) => [.../* @__PURE__ */ new Set([...e.stopped, ...oo])], Rp = (e) => new Date(e * 1e3).toISOString().slice(0, 10), Op = 600;
async function _a(e) {
  const t = await iu(e, au);
  return !t || typeof t != "object" || Array.isArray(t) ? {} : Object.fromEntries(
    Object.entries(t).filter(([, o]) => o && typeof o == "object" && Array.isArray(o.silent)).slice(0, 60).map(([o, n]) => [o, { ...n, silent: n.silent.map(String).slice(-5), lost: Number(n.lost) || 0 }])
  );
}
const lu = (e, t) => Sa(e, au, t);
function Tp(e, t, o) {
  if (t.relays.every((r) => r.credential === "unreachable" && r.recovery === "unreachable")) return e;
  const n = { ...e };
  for (const { relayUrl: r, credential: s, recovery: a } of t.relays) {
    const i = { ...n[r] ?? { silent: [], lost: 0 } };
    s === "unreachable" && a === "unreachable" ? i.silent = [.../* @__PURE__ */ new Set([...i.silent, Rp(o)])].slice(-5) : (i.silent = [], i.answered = Math.floor(o), i.took !== void 0 && o - i.took >= Op && s !== "unreachable" && a !== "unreachable" && ((s === "missing" || a === "missing") && i.lost++, delete i.took)), n[r] = i;
  }
  return n;
}
const Np = (e) => /^(blocked|restricted|pow|auth-required)\b/iu.test(e.trim()) || /\b(paid|payment|whitelist|web of trust)\b/iu.test(e);
function Cp(e, t, o) {
  const n = { ...e };
  for (const { relayUrl: r, credential: s, recovery: a } of t.relays) {
    const i = { ...n[r] ?? { silent: [], lost: 0 } }, c = [s, a].find((l) => !l.ok && Np(l.message));
    s.ok && a.ok ? (i.took = Math.floor(o), delete i.refused) : c && !cn.includes(r) && (i.refused = c.message.slice(0, 200)), n[r] = i;
  }
  return n;
}
const Mp = Date.UTC(2026, 10, 18, 12) / 1e3;
function Ip(e, t) {
  return oo.includes(e) && !t?.answered ? { why: "silent", since: Mp } : t ? t.silent.length >= 3 ? { why: "silent", days: t.silent.length, ...t.answered ? { since: t.answered } : {} } : t.lost >= 2 ? { why: "loses" } : t.refused ? { why: "refuses", said: t.refused } : null : null;
}
const Dp = (e, t = []) => e.relays.filter((o) => o.credential === "current" && o.recovery === "current" && !cn.includes(o.relayUrl) && !t.includes(o.relayUrl)).length;
function Lp(e, t, o) {
  return t.every((n) => o.includes(n)) ? "" : Dp(e, [...t, ...o]) < _p ? "Then fewer than four of BitLogin's own relays would keep your account, and a new device looks only there. Send your account to more of them first." : "";
}
const xp = 4;
function Up(e, t, o) {
  const n = e.filter((c) => c[0] === "r" && typeof c[1] == "string"), r = new Set(o.map(Je)), s = n.filter((c) => !r.has(Je(c[1]))), a = o.filter((c, l) => t.includes(c) && o.indexOf(c) === l).slice(0, xp), i = (c) => n.find((l) => Je(l[1]) === Je(c)) ?? ["r", c];
  return a.length < 2 || n.length - s.length <= a.length ? null : [...a.map(i), ...s];
}
function $p(e, t) {
  return e ? e.ok ? t ? "" : "That relay takes records, but doesn't keep them. Nothing was changed." : /^timeout/u.test(e.message) ? "That relay didn't answer. Nothing was changed." : `That relay won't take an account's copies${e.message ? `: “${e.message.replace(/[\p{C}\s]+/gu, " ").trim().slice(0, 140)}”` : ""}. Nothing was changed.` : "That relay didn't answer. Nothing was changed.";
}
const Lo = 1, Bp = 3600, Fp = 86400, qp = (e) => {
  try {
    const t = JSON.parse(e ?? "");
    return { round: Number(t.round) || 0, at: Number(t.at) || 0, bitrelay: t.bitrelay === !0 };
  } catch {
    return { round: 0, at: 0, bitrelay: !1 };
  }
};
async function Gp(e) {
  const t = e.mark.round < Lo, o = e.now() - e.mark.at;
  if (t ? o < Bp : e.mark.bitrelay || !e.bitrelay || o < Fp) return "not-due";
  const n = { ...e.mark, at: Math.floor(e.now()) };
  await e.save(n);
  const r = await e.relays();
  if (!r) return "unsure";
  const s = await e.look(r);
  if (s.relays.some((d) => d.credential === "newer" || d.recovery === "newer"))
    return await e.save({ ...n, round: Lo }), "stale";
  const a = s.relays.filter((d) => d.credential !== "unreachable").length;
  if (s.credentialCurrentCount === 0 || a < Math.ceil(r.length / 2)) return "unsure";
  const i = s.relays.filter((d) => d.credential !== "current" || d.recovery !== "current").map((d) => d.relayUrl), c = t ? i : i.filter((d) => d === e.bitrelay);
  if (!e.still()) return "unsure";
  c.length > 0 && await e.send(c);
  let l = e.bitrelay !== "" && r.includes(e.bitrelay) && !i.includes(e.bitrelay);
  if (c.includes(e.bitrelay)) {
    const d = (await e.look([e.bitrelay])).relays[0];
    l = d?.credential === "current" && d.recovery === "current";
  }
  return await e.save({ round: Lo, at: Math.floor(e.now()), bitrelay: l }), "done";
}
const Vp = 2e3, uu = (e) => `bitlogin:count:${e}`, Wp = 36e5, Jp = 5e3, ws = (e, t) => Array.isArray(e) ? e.filter((o) => typeof o == "number" && Number.isFinite(o) && t - o < Wp && o - t <= Jp) : [], jp = (e, t) => {
  const o = [...e], n = t.filter((r) => {
    const s = o.indexOf(r);
    return s < 0 ? !0 : (o.splice(s, 1), !1);
  });
  return [...e, ...n].sort((r, s) => r - s);
};
async function Hp(e) {
  const t = async () => {
    const r = e.now();
    let s = ws(e.memory.get(e.key), r);
    if (e.write)
      try {
        s = jp(ws(JSON.parse(await e.store.get(e.key) ?? "[]"), r), s);
      } catch {
      }
    const a = ny(e.limits, s);
    if (!a.take(r)) return "slow";
    const i = a.times();
    if (e.write) {
      const c = () => e.store.set(e.key, JSON.stringify(i)).then(() => !0, () => !1);
      if (!(await c() || await c()) && e.outlives) return "unsaved";
    }
    return e.memory.set(e.key, i), "ok";
  };
  if (!e.write || !e.locks) return t();
  let o = !1, n = "unsaved";
  try {
    return await e.locks.request(uu(e.key), { signal: AbortSignal.timeout(Vp) }, async () => (o = !0, n = await t())), n;
  } catch {
    return o ? n : t();
  }
}
async function Yp(e) {
  const t = (o) => ws(o, e.now()).length === 0;
  for (const [o, n] of e.memory) t(n) && e.memory.delete(o);
  for (const o of await e.store.keys(e.prefix).catch(() => [])) {
    const n = async () => {
      let r = [];
      try {
        r = JSON.parse(await e.store.get(o) ?? "[]");
      } catch {
      }
      t(r) && await e.store.delete(o);
    };
    await (e.locks ? e.locks.request(uu(o), { ifAvailable: !0 }, async (r) => r ? n() : void 0) : n()).catch(() => {
    });
  }
}
const du = "bitlogin.connection.v1", yu = "bitlogin.connection.nwc.v1", Hi = 120, Qp = /* @__PURE__ */ new Set(["active", "suspended", "deleted"]), zp = /* @__PURE__ */ new Set(["connectable", "personal"]);
class Dt extends Error {
  constructor(t) {
    super(t), this.name = "ConnectionRecordError";
  }
}
function fu(e, t) {
  return _e(`bitlogin|connection-record|v1|${e}|30078|${t}`);
}
function hu(e) {
  const t = e, o = (s) => {
    throw new Dt(s);
  };
  (!t || typeof t != "object") && o("Connection record must be an object."), t.schema !== du && o("Unsupported connection record schema (§CV8.3)."), typeof t.connection_id != "string" && o("connection_id must be a string (§CV7)."), (typeof t.connection_type != "string" || t.connection_type.length === 0) && o("connection_type must be a non-empty string (§CV8.3)."), zp.has(t.tier) || o("tier must be connectable or personal."), Qp.has(t.state) || o("state must be active, suspended, or deleted (§CV8.3)."), (typeof t.label != "string" || t.label.length > Hi) && o(`label must be a string of at most ${Hi} characters.`), (!Number.isInteger(t.created_at) || !Number.isInteger(t.updated_at)) && o("created_at and updated_at must be integers (§CV8.3).");
  const n = t.credential;
  (!n || typeof n != "object" || typeof n.schema != "string") && o("credential must be an object naming its profile schema (§CV8.3).");
  const r = t.application_binding;
  (!r || typeof r != "object" || r.origin !== null && typeof r.origin != "string" || r.app_pubkey !== null && typeof r.app_pubkey != "string") && o("application_binding must carry origin and app_pubkey (string or null)."), t.notes !== null && typeof t.notes != "string" && o("notes must be a string or null.");
}
async function xo(e) {
  hu(e.record);
  const t = ln(e.vaultPrk), o = _(t), n = ru(e.record.connection_id), r = nu(e.recordPrk, e.record.connection_id), s = await ha(e.record, r, fu(o, n));
  return pe({
    pubkey: o,
    created_at: Un(e.previousCreatedAt, e.now),
    kind: ue,
    tags: [["d", n]],
    content: JSON.stringify(s)
  }, t);
}
async function Xp(e, t, o) {
  if (!C(e))
    throw new Dt("Connection record event has an invalid id or signature.");
  const n = _(ln(t));
  if (e.pubkey !== n)
    throw new Dt("Connection record event is not signed by this vault's identity.");
  const r = lt(e, "d") ?? "", s = ou(r);
  if (s === null)
    throw new Dt("Connection record event has a malformed d tag.");
  const a = JSON.parse(e.content), i = fu(e.pubkey, r), c = [
    { prk: t, tier: "connectable" },
    ...o ? [{ prk: o, tier: "personal" }] : []
  ];
  for (const l of c) {
    let d;
    try {
      d = await wa(a, nu(l.prk, s), i);
    } catch {
      continue;
    }
    if (hu(d), d.connection_id !== s)
      throw new Dt("Connection record id does not match its d tag.");
    if (d.tier !== l.tier)
      throw new Dt("Connection record tier does not match the key that decrypted it.");
    return { record: d, tier: l.tier, event: e };
  }
  return null;
}
function Zp(e, t) {
  return {
    ...e,
    state: "deleted",
    credential: { schema: e.credential.schema },
    notes: null,
    updated_at: t
  };
}
const Br = /^[0-9a-f]{64}$/u;
class Qe extends Error {
  constructor(t) {
    super(t), this.name = "NwcParseError";
  }
}
function Yi(e) {
  const t = e.trim();
  if (!/^nostr\+walletconnect:\/\//iu.test(t))
    throw new Qe("Not an NWC URI: it must start with nostr+walletconnect://");
  let o;
  try {
    o = new URL(t.replace(/^nostr\+walletconnect:\/\//iu, "http://"));
  } catch {
    throw new Qe("The NWC URI is malformed.");
  }
  const n = o.hostname.toLowerCase();
  if (!Br.test(n))
    throw new Qe("The NWC URI's wallet service pubkey is not 64-char hex.");
  const r = [], s = [];
  let a = null, i = null;
  for (const [c, l] of o.searchParams.entries())
    if (c === "relay") {
      if (!sn(l))
        throw new Qe("An NWC relay must use secure WebSockets, except for an explicit loopback development endpoint.");
      r.push(l);
    } else if (c === "secret") {
      const d = l.toLowerCase();
      if (!Br.test(d))
        throw new Qe("The NWC URI's secret is not a 64-char hex client key.");
      a = d;
    } else c === "lud16" ? i = l : s.push([c, l]);
  if (r.length === 0)
    throw new Qe("The NWC URI names no relay.");
  if (a === null)
    throw new Qe("The NWC URI carries no secret.");
  return {
    schema: yu,
    wallet_pubkey: n,
    relays: r,
    secret: a,
    lud16: i,
    extra_params: s
  };
}
function eg(e) {
  wu(e);
  const t = new URLSearchParams();
  for (const o of e.relays)
    t.append("relay", o);
  t.append("secret", e.secret), e.lud16 !== null && t.append("lud16", e.lud16);
  for (const [o, n] of e.extra_params)
    t.append(o, n);
  return `nostr+walletconnect://${e.wallet_pubkey}?${t.toString()}`;
}
function tg(e, t) {
  return e.wallet_pubkey === t.wallet_pubkey && e.secret === t.secret;
}
function wu(e) {
  const t = e, o = (n) => {
    throw new Qe(n);
  };
  (!t || typeof t != "object") && o("NWC credential must be an object."), t.schema !== yu && o("NWC credential has the wrong schema."), (typeof t.wallet_pubkey != "string" || !Br.test(t.wallet_pubkey)) && o("NWC credential wallet_pubkey must be 64-char lowercase hex."), (!Array.isArray(t.relays) || t.relays.length === 0 || t.relays.some((n) => typeof n != "string")) && o("NWC credential must name at least one relay."), t.relays.some((n) => !sn(n)) && o("NWC relays must use secure WebSockets, except for explicit loopback development endpoints."), (typeof t.secret != "string" || !Br.test(t.secret)) && o("NWC credential secret must be 64-char lowercase hex."), t.lud16 !== null && typeof t.lud16 != "string" && o("NWC credential lud16 must be a string or null."), (!Array.isArray(t.extra_params) || t.extra_params.some((n) => !Array.isArray(n) || n.length !== 2 || typeof n[0] != "string" || typeof n[1] != "string")) && o("NWC credential extra_params must be [key, value] string pairs.");
}
const ng = "bitlogin:vault-hwm:v2:", rg = "bitlogin/vault-hwm-index/v2", pu = "bitlogin/vault-hwm-encryption/v2", og = /^[0-9a-f]{64}$/u;
class st extends Error {
  constructor() {
    super("The local Connection Vault rollback marker is invalid or has been tampered with."), this.name = "RecordHighWaterMarkError";
  }
}
function Pa(e) {
  if (!e || typeof e != "object")
    return !1;
  const t = e;
  return Number.isInteger(t.createdAt) && (t.createdAt ?? -1) >= 0 && typeof t.eventId == "string" && og.test(t.eventId);
}
function gu(e, t) {
  io(t);
  const o = Pt(e, rg, 32), n = _e(t);
  try {
    return `${ng}${re(zc(Ws, o, n))}`;
  } finally {
    b(o, n);
  }
}
function sg(e, t) {
  return `bitlogin:vault-hwm:${tu(e)}:${t}`;
}
async function ag(e, t, o) {
  const n = Pt(e, pu, 32), r = _e(JSON.stringify(o)), s = _e(t);
  try {
    const a = await vl(n, r, s), i = {
      v: 2,
      nonce: re(a.nonce),
      ciphertext: re(a.ciphertext)
    };
    return JSON.stringify(i);
  } finally {
    b(n, r, s);
  }
}
async function ig(e, t, o) {
  const n = Pt(e, pu, 32), r = _e(t);
  let s;
  try {
    const a = JSON.parse(o);
    if (a.v !== 2 || typeof a.nonce != "string" || typeof a.ciphertext != "string")
      throw new st();
    s = await ml(n, de(a.nonce), de(a.ciphertext), r);
    const i = JSON.parse(Js(s));
    if (!Pa(i))
      throw new st();
    return i;
  } catch (a) {
    throw a instanceof st ? a : new st();
  } finally {
    b(n, r), s && b(s);
  }
}
async function vu(e, t, o, n) {
  const r = gu(t, o);
  await e.set(r, await ag(t, r, n));
}
async function mu(e, t, o) {
  const n = gu(t, o), r = await e.get(n);
  if (r !== void 0)
    return ig(t, n, r);
  const s = sg(t, o), a = await e.get(s);
  if (a === void 0)
    return null;
  try {
    const i = JSON.parse(a);
    if (!Pa(i))
      throw new st();
    return await vu(e, t, o, i), await e.delete(s), i;
  } catch (i) {
    throw i instanceof st ? i : new st();
  }
}
async function bu(e, t, o, n) {
  if (!Pa(n))
    throw new st();
  const r = await mu(e, t, o);
  r && Qo({ created_at: n.createdAt, id: n.eventId }, { created_at: r.createdAt, id: r.eventId }) <= 0 || await vu(e, t, o, n);
}
async function cg(e) {
  const t = ln(e.vaultPrk), o = new F(e.relayUrls, { authPrivateKey: t });
  let n;
  try {
    n = await Et(o, e.event, {
      dTag: ru(e.connectionId),
      minAcks: e.minAcknowledgements,
      // The readback bar follows the ack bar: a caller publishing to fewer
      // relays (a targeted repair, a test) has already lowered its quorum.
      minReadbacks: e.minAcknowledgements,
      timeoutMs: e.timeoutMs
    });
  } finally {
    o.closeAll(), b(t);
  }
  return n.success && await bu(e.store, e.vaultPrk, e.connectionId, {
    createdAt: e.event.created_at,
    eventId: e.event.id
  }), n;
}
const Qi = 500;
async function lg(e) {
  const t = ln(e.vaultPrk), o = _(t), n = new F(e.relayUrls, { authPrivateKey: t });
  let r;
  try {
    r = await n.queryQuorum({ kinds: [ue], authors: [o], limit: Qi }, e.timeoutMs);
  } finally {
    n.closeAll(), b(t);
  }
  const s = r.outcomes.some((l) => l.events.length >= Qi), a = /* @__PURE__ */ new Map();
  for (const l of r.outcomes.flatMap((d) => d.events)) {
    if (!C(l) || l.pubkey !== o)
      continue;
    const d = ou(lt(l, "d") ?? "");
    if (d === null)
      continue;
    const y = a.get(d);
    (!y || Qo(l, y) > 0) && a.set(d, l);
  }
  const i = /* @__PURE__ */ new Map(), c = [];
  for (const [l, d] of a) {
    const y = await mu(e.store, e.vaultPrk, l);
    if (y !== null && Qo(d, {
      created_at: y.createdAt,
      id: y.eventId
    }) < 0) {
      c.push(l);
      continue;
    }
    i.set(l, d), await bu(e.store, e.vaultPrk, l, {
      createdAt: d.created_at,
      eventId: d.id
    });
  }
  return {
    events: i,
    rollbackWarnings: c,
    quorumMet: r.quorumMet,
    respondedCount: r.respondedCount,
    truncated: s
  };
}
class ug {
  vaultPrk;
  personalPrk = null;
  destroyed = !1;
  connectionVaultRoot;
  vaultPublicKey;
  constructor(t) {
    this.connectionVaultRoot = t.slice(), this.vaultPrk = kp(this.connectionVaultRoot), this.vaultPublicKey = tu(this.vaultPrk);
  }
  get sudoActive() {
    return this.personalPrk !== null;
  }
  /** Opens a sudo window. Consumes (wipes) the caller's sudo key copy. */
  enableSudo(t) {
    this.endSudo(), this.personalPrk = Ep(this.connectionVaultRoot, t), b(t);
  }
  /** Closes the sudo window and wipes the personal-tier key material. */
  endSudo() {
    this.personalPrk && b(this.personalPrk), this.personalPrk = null;
  }
  /**
   * Wipes everything this session holds, permanently.
   *
   * The ROOT is wiped too, not just the derived prk: the root regenerates the
   * prk and (with a sudo key) the personal prk, so leaving it live made
   * "wipes everything" false. And the session is marked destroyed rather than
   * merely zeroed, because a zeroed prk is not inert -- deriveRecordKey and
   * deriveVaultSigningKey over 32 zero bytes are deterministic, WORLD-
   * COMPUTABLE values. A stale reference calling createConnection() after
   * teardown would otherwise seal a wallet secret under a key any observer
   * can derive, sign it with a publicly known identity, and report success.
   * Failing loudly is the only safe behaviour.
   */
  destroy() {
    this.endSudo(), b(this.vaultPrk, this.connectionVaultRoot), this.destroyed = !0;
  }
  prkForTier(t) {
    if (this.destroyed)
      throw new Error("This vault session was destroyed; create a new one from the account's root.");
    if (t === "connectable")
      return this.vaultPrk;
    if (!this.personalPrk)
      throw new Error("Personal-tier records require an open sudo window (enableSudo).");
    return this.personalPrk;
  }
  /** Builds a fresh record + its signed event. Purely local; publish separately. */
  async createConnection(t) {
    const o = t.now ?? Math.floor(Date.now() / 1e3), n = {
      schema: du,
      connection_id: Sp(),
      connection_type: t.connection_type,
      tier: t.tier,
      state: "active",
      label: t.label,
      created_at: o,
      updated_at: o,
      credential: t.credential,
      application_binding: t.application_binding ?? {
        origin: null,
        app_pubkey: null
      },
      notes: t.notes ?? null
    }, r = await xo({
      vaultPrk: this.vaultPrk,
      recordPrk: this.prkForTier(t.tier),
      record: n,
      now: o
    });
    return { record: n, event: r };
  }
  /** Replaces a record's content. The tier is immutable — moving a secret
   *  between tiers is a delete-and-recreate, never a silent re-encryption. */
  async updateConnection(t, o, n) {
    const r = n ?? Math.floor(Date.now() / 1e3), s = {
      ...t.record,
      ...o,
      tier: t.record.tier,
      connection_id: t.record.connection_id,
      created_at: t.record.created_at,
      updated_at: r
    }, a = await xo({
      vaultPrk: this.vaultPrk,
      recordPrk: this.prkForTier(s.tier),
      record: s,
      previousCreatedAt: t.event.created_at,
      now: r
    });
    return { record: s, event: a };
  }
  /** §CV11 step 2: the encrypted tombstone replacement. */
  async deleteConnection(t, o) {
    const n = o ?? Math.floor(Date.now() / 1e3), r = Zp(t.record, n), s = await xo({
      vaultPrk: this.vaultPrk,
      recordPrk: this.prkForTier(r.tier),
      record: r,
      previousCreatedAt: t.event.created_at,
      now: n
    });
    return { record: r, event: s };
  }
  /** Trial-decrypts one event; personal-tier records resolve only inside a sudo window. */
  decryptEvent(t) {
    return this.destroyed ? Promise.reject(new Error("This vault session was destroyed; create a new one from the account's root.")) : Xp(t, this.vaultPrk, this.personalPrk ?? void 0);
  }
  /** §CV11 step 3: a NIP-09 deletion request for a replaced record event,
   *  signed by the vault identity. Best-effort by contract — the encrypted
   *  tombstone is the durable part of a deletion, this is the courtesy ask. */
  buildDeletionRequest(t, o) {
    if (this.destroyed)
      throw new Error("This vault session was destroyed; create a new one from the account's root.");
    return Nl({
      privateKey: ln(this.vaultPrk),
      eventIdToDelete: t,
      deletedEventKind: ue,
      createdAt: o ?? Math.floor(Date.now() / 1e3)
    });
  }
  publish(t) {
    return cg({ vaultPrk: this.vaultPrk, ...t });
  }
  fetchEvents(t) {
    return lg({ vaultPrk: this.vaultPrk, ...t });
  }
  /**
   * Fetches and decrypts everything decryptable right now. Outside a sudo
   * window the personal tier is simply absent from the result — invisible,
   * not erroring, exactly like the app-facing API contract.
   */
  async listConnections(t) {
    const o = await this.fetchEvents(t);
    if (!o.quorumMet && !t.acknowledgeIncompleteQuorum)
      throw new Error("Not enough vault relays answered to list your connections reliably. Check your connection and retry.");
    const n = [], r = [];
    for (const s of o.events.values())
      try {
        const a = await this.decryptEvent(s);
        a && n.push(a);
      } catch {
        r.push(s.id);
      }
    return n.sort((s, a) => a.record.updated_at - s.record.updated_at), {
      connections: n,
      rollbackWarnings: o.rollbackWarnings,
      unreadable: r,
      truncated: o.truncated,
      quorumMet: o.quorumMet
    };
  }
}
const dg = "bitlogin:here:v1:", ku = (e) => dg + e, yg = "bitlogin:session:v1";
async function fg(e, t) {
  try {
    return t.signerOnly ? t.site ? await e.get(ku(t.site)) !== void 0 : null : await e.get(t.keptSlot) !== void 0 ? !0 : await e.get(yg) === void 0 ? !1 : tt(await e.get(nt))?.pubkey === t.pubkey;
  } catch {
    return null;
  }
}
const hg = 400, wg = 1e4;
async function pg(e, t, o = (n) => new Promise((r) => setTimeout(r, n))) {
  let n = hg;
  for (; ; ) {
    const r = await e();
    if (r !== null) return r;
    if (!t() || (await o(n), n = Math.min(n * 2, wg), !t())) return null;
  }
}
const gg = "This browser's BitLogin data was cleared, so you're signed out here. Sign in again.";
function vg(e) {
  const t = e?.keep;
  if (!Array.isArray(t) || t.length === 0 || !t.some((o) => Array.isArray(o?.proofs) && o.proofs.length > 0)) throw new Error(gg);
  return { keep: t, destroy: [] };
}
function mg(e) {
  let t = 0;
  for (const o of e) for (const n of Array.isArray(o?.proofs) ? o.proofs : []) Number.isSafeInteger(n?.amount) && n.amount > 0 && (t += n.amount);
  return t;
}
function bg(e) {
  return `No relay took the ${e} ${e === 1 ? "sat" : "sats"} just received, and this browser's BitLogin data was cleared, so they aren't kept here either. Sign in again, then use "Restore from the mints" in your wallet.`;
}
const Jn = "bitlogin:session:v1", Aa = "bitlogin:session-device-key:v1";
function Eu(e) {
  return !!(e && typeof e == "object" && e.v === 3 && typeof e.iv == "string" && typeof e.ciphertext == "string");
}
async function Su(e, t) {
  if (e.length !== 32) throw new Error("Not a lock key.");
  return crypto.subtle.importKey("raw", bn(e), "AES-GCM", !1, [t]);
}
async function ze(e, t = Jn) {
  try {
    const o = await e.get(t);
    if (!o) return "none";
    const n = JSON.parse(o);
    return Eu(n) ? "locked" : _u(n) ? "open" : "none";
  } catch {
    return "none";
  }
}
function nr(e) {
  let t = "";
  for (const o of e) t += String.fromCharCode(o);
  return btoa(t);
}
function rr(e) {
  const t = atob(e);
  return Uint8Array.from(t, (o) => o.charCodeAt(0));
}
function bn(e) {
  const t = new Uint8Array(e.byteLength);
  return t.set(e), t.buffer;
}
function _u(e) {
  return !!(e && typeof e == "object" && e.v === 2 && typeof e.iv == "string" && typeof e.ciphertext == "string");
}
async function Wt(e, t, o, n = Jn) {
  const r = {
    everydayPrivateKeyHex: Array.from(t.everydayPrivateKey, (s) => s.toString(16).padStart(2, "0")).join(""),
    accountId: t.accountId,
    recoveryPublicKey: t.recoveryPublicKey,
    activeCredentialEvent: t.activeCredentialEvent,
    activeRecoveryEvent: t.activeRecoveryEvent,
    ...t.connectionVaultRoot ? {
      connectionVaultRootHex: Array.from(
        t.connectionVaultRoot,
        (s) => s.toString(16).padStart(2, "0")
      ).join("")
    } : {},
    ...t.vaultEnabled !== void 0 ? { vaultEnabled: t.vaultEnabled } : {},
    ...t.everydayKeyDerived !== void 0 ? { everydayKeyDerived: t.everydayKeyDerived } : {}
  };
  try {
    if (typeof e.getOrCreateDeviceKey != "function") {
      await e.delete(n);
      return;
    }
    const s = await e.getOrCreateDeviceKey(Aa), a = crypto.getRandomValues(new Uint8Array(12)), i = new TextEncoder().encode(JSON.stringify(r)), c = await crypto.subtle.encrypt({ name: "AES-GCM", iv: a }, s, i), l = {
      v: 2,
      iv: nr(a),
      ciphertext: nr(new Uint8Array(c))
    };
    if (!o) {
      await e.set(n, JSON.stringify(l));
      return;
    }
    const d = crypto.getRandomValues(new Uint8Array(12)), y = await crypto.subtle.encrypt({ name: "AES-GCM", iv: d }, await Su(o, "encrypt"), new TextEncoder().encode(JSON.stringify(l))), f = { v: 3, iv: nr(d), ciphertext: nr(new Uint8Array(y)) };
    await e.set(n, JSON.stringify(f));
  } catch {
    o && await e.delete(n).catch(() => {
    });
  }
}
async function Jt(e, t, o = Jn, n) {
  let r;
  try {
    r = await e.get(o);
  } catch (s) {
    return n?.(zi(s)), null;
  }
  if (!r) return null;
  try {
    let s = JSON.parse(r);
    if (Eu(s)) {
      if (!t) return null;
      const l = await crypto.subtle.decrypt({ name: "AES-GCM", iv: bn(rr(s.iv)) }, await Su(t, "decrypt"), bn(rr(s.ciphertext)));
      s = JSON.parse(new TextDecoder().decode(l));
    }
    if (!_u(s) || typeof e.getOrCreateDeviceKey != "function")
      return await e.delete(o), null;
    const a = await e.getOrCreateDeviceKey(Aa), i = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: bn(rr(s.iv)) },
      a,
      bn(rr(s.ciphertext))
    ), c = JSON.parse(new TextDecoder().decode(i));
    return typeof c.everydayPrivateKeyHex != "string" || typeof c.accountId != "string" || typeof c.recoveryPublicKey != "string" || !c.activeCredentialEvent || !c.activeRecoveryEvent ? null : {
      everydayPrivateKey: Uint8Array.from(
        c.everydayPrivateKeyHex.match(/.{1,2}/g) || [],
        (l) => Number.parseInt(l, 16)
      ),
      accountId: c.accountId,
      recoveryPublicKey: c.recoveryPublicKey,
      activeCredentialEvent: c.activeCredentialEvent,
      activeRecoveryEvent: c.activeRecoveryEvent,
      ...typeof c.connectionVaultRootHex == "string" ? {
        connectionVaultRoot: Uint8Array.from(
          c.connectionVaultRootHex.match(/.{1,2}/g) || [],
          (l) => Number.parseInt(l, 16)
        )
      } : {},
      ...typeof c.vaultEnabled == "boolean" ? { vaultEnabled: c.vaultEnabled } : {},
      ...typeof c.everydayKeyDerived == "boolean" ? { everydayKeyDerived: c.everydayKeyDerived } : {}
    };
  } catch (s) {
    return n?.(zi(s)), null;
  }
}
function zi(e) {
  return e instanceof Error && /^[A-Za-z]{1,40}$/u.test(e.name) ? e.name : "Error";
}
const kg = "bitlogin:kept-session:v1:", X = (e) => kg + e;
async function Ne(e, t = Jn) {
  try {
    await e.delete(t);
  } catch {
  }
}
async function Xi(e) {
  try {
    await e.delete(Jn), typeof e.deleteDeviceKey == "function" && await e.deleteDeviceKey(Aa);
  } catch {
  }
}
const ps = "bitlogin:kept-accounts:v1", Fr = {
  /** No more accounts than this are kept on one device. The one least lately used goes first. */
  accounts: 8
}, Eg = /^[0-9a-f]{64}$/u;
function Ka(e) {
  if (!e || typeof e != "object") return null;
  const t = e;
  if (typeof t.pubkey != "string" || !Eg.test(t.pubkey)) return null;
  const o = Ht({ name: t.name, picture: t.picture, about: t.about }) ?? {}, n = typeof t.at == "number" && Number.isFinite(t.at) && t.at > 0 ? Math.floor(t.at) : 0;
  let r;
  try {
    r = Kn(t.pubkey);
  } catch {
    return null;
  }
  return { pubkey: t.pubkey, npub: r, ...o, at: n };
}
function Pu(e) {
  if (!e) return [];
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    return [];
  }
  if (!Array.isArray(t)) return [];
  const o = /* @__PURE__ */ new Set(), n = [];
  for (const r of t.slice(0, Fr.accounts * 2)) {
    const s = Ka(r);
    !s || o.has(s.pubkey) || (o.add(s.pubkey), n.push(s));
  }
  return n.sort((r, s) => s.at - r.at).slice(0, Fr.accounts);
}
function gs(e, t, o, n = {}) {
  const r = e.find((i) => i.pubkey === t), s = Ka({
    pubkey: t,
    at: o,
    name: Cr(n.name) || r?.name,
    picture: n.picture ?? r?.picture,
    about: n.about ?? r?.about
  });
  if (!s) return { list: [...e], dropped: [] };
  const a = [s, ...e.filter((i) => i.pubkey !== t)];
  return { list: a.slice(0, Fr.accounts), dropped: a.slice(Fr.accounts).map((i) => i.pubkey) };
}
function Zi(e, t, o) {
  return e.map((n) => n.pubkey === t ? Ka({ ...n, name: Cr(o.name) || n.name, picture: o.picture ?? n.picture, about: o.about ?? n.about }) ?? n : n);
}
const Er = (e, t) => e.filter((o) => o.pubkey !== t);
async function te(e) {
  try {
    return Pu(await e.get(ps));
  } catch {
    return [];
  }
}
async function Ce(e, t) {
  try {
    t.length === 0 ? await e.delete(ps) : await e.set(ps, JSON.stringify(t));
  } catch {
  }
}
function Sg(e, t) {
  const o = zo(t);
  if (!o || o.owner !== e.getPublicKey() || o.op !== "roster" && o.op !== "propose") throw new Error("Invalid backlog review.");
  const n = Math.floor(Date.now() / 1e3);
  if (o.op === "roster") return [e.signEvent({ kind: 30441, tags: o.event.tags, content: "", created_at: n })];
  const r = Vd(o.roster);
  return o.items.map((s) => {
    const a = le(32);
    try {
      const i = we(a), c = Object.fromEntries(r.map((y) => [y, e.nip44Encrypt(y, i)])), l = Nr(a, JSON.stringify(s)), d = Wd(we(le(6)), r);
      return e.signEvent({ kind: 30442, created_at: n, tags: d, content: JSON.stringify({ v: 1, keys: c, body: l }) });
    } finally {
      b(a);
    }
  });
}
const ec = Zs + "/v1/me/import", _g = new TextEncoder();
function Au(e, t) {
  const o = zo(t);
  if (o?.op !== "import" || o.owner !== e.getPublicKey()) throw new Error("Invalid backlog import.");
  const n = o.events.map((s) => {
    const { keys: a, body: i } = JSON.parse(s.content), c = e.nip44Decrypt(o.owner, a[o.owner]);
    if (!/^[0-9a-f]{64}$/u.test(c)) throw new Error("Invalid proposal key.");
    const l = Cn(c);
    try {
      const d = no(l, i), y = JSON.parse(d);
      if (JSON.stringify(y) !== d) throw new Error("Invalid proposal content.");
      return y;
    } finally {
      b(l);
    }
  }), r = zo({ op: "propose", owner: o.owner, roster: o.roster, items: n });
  if (r?.op !== "propose") throw new Error("Only new proposals can be imported.");
  return { req: o, items: r.items };
}
function Pg(e, t) {
  return Au(e, t).items;
}
async function Ag(e, t) {
  const { req: o } = Au(e, t), n = JSON.stringify({ events: o.events }), r = _g.encode(n);
  if (o.events.length > 20 || r.length > 1024 * 1024) throw new Error("Import batch too large.");
  const s = we(new Uint8Array(await crypto.subtle.digest("SHA-256", r))), a = e.signEvent({
    kind: 27235,
    created_at: Math.floor(Date.now() / 1e3),
    content: "",
    tags: [
      ["u", ec],
      ["method", "POST"],
      ["payload", s],
      ["nonce", we(le(16))]
    ]
  }), i = await fetch(ec, {
    method: "POST",
    body: n,
    headers: { Authorization: "Nostr " + btoa(JSON.stringify(a)), "Content-Type": "application/json" },
    credentials: "omit",
    cache: "no-store",
    referrerPolicy: "no-referrer",
    redirect: "error",
    signal: AbortSignal.timeout(2e4)
  });
  if (i.status !== 200 || i.redirected) throw new Error("Import unconfirmed.");
  const c = await i.json(), l = Jd(o.events, c?.results, !0);
  if (!l) throw new Error("Import unconfirmed.");
  return l;
}
const at = "bitlogin:signer-grant:v1:", Ku = "bitlogin:signer-grant-device-key:v1", Ee = {
  /**
   * A remembered grant's end: none, held as a date far ahead (2026-12-04, the owner: a site stays allowed until the
   * user takes it back). A grant that lets a site read private messages, or a headset's own key (Way 2), keeps the
   * end it was given.
   */
  openUntil: Me.openUntil,
  /** A grant that lets a site read private messages: seven days from Allow (the owner, 2026-11-20). */
  messagesSec: Me.messagesSec,
  /** What a site BitLogin knew was kept for before 2026-12-04, read only to date a grant kept then with no `at`. */
  oldKeepSec: 720 * 3600,
  /** The same for a site it did not know. */
  oldUnknownKeepSec: 168 * 3600,
  /** How many recent room passes are remembered, to count them across page loads. */
  passKept: 10,
  /** How many recent signatures are remembered, to count them across page loads. */
  signedKept: 60
}, Uo = (e) => e.at ?? e.until - ((V(e.site) ? De(e.site) : Xo(e.site) !== null) ? Ee.oldKeepSec : Ee.oldUnknownKeepSec), Lt = (e, t) => t?.includes("messages") ? Math.floor(e) + Ee.messagesSec : Ee.openUntil, Kg = /^[0-9a-f]{64}$/u;
function Ie(e) {
  if (typeof e != "string" || e.length > 300 || e.includes("*")) return "";
  try {
    const t = new URL(e);
    return (t.protocol === "https:" || t.protocol === "http:") && t.origin === e ? t.origin : "";
  } catch {
    return "";
  }
}
const jn = (e) => V(e) || Ie(e), tc = (e) => btoa(Array.from(e, (t) => String.fromCharCode(t)).join("")), nc = (e) => Uint8Array.from(atob(e), (t) => t.charCodeAt(0)), rc = (e) => {
  const t = new Uint8Array(e.byteLength);
  return t.set(e), t.buffer;
}, Ru = (e) => Array.from(e, (t) => t.toString(16).padStart(2, "0")).join("");
async function Oe(e, t, o) {
  const n = jn(t.site);
  if (!n || t.everydayPrivateKey.length !== 32 || typeof e.getOrCreateDeviceKey != "function" || V(n) && t.permissions) return !1;
  const r = Math.min(Math.floor(t.until), Lt(o, !t.permissions && !V(n) ? ce(t.more) : []));
  if (!(r > o)) return !1;
  const s = crypto.getRandomValues(new Uint8Array(12));
  try {
    const a = await e.getOrCreateDeviceKey(Ku), i = JSON.stringify({
      site: n,
      key: Ru(t.everydayPrivateKey),
      until: r,
      ...t.name ? { name: t.name.slice(0, 48) } : {},
      ...Ht(t.profile) ? { profile: Ht(t.profile) } : {},
      // An application's public signatures are counted up to its own hourly limit, so more of them are kept.
      signed: t.signed.filter((d) => Number.isFinite(d)).slice(-(t.permissions ? jt.public.hourly : Ee.signedKept)),
      ...t.permissions ? { permissions: t.permissions } : {},
      ...!t.permissions && !V(n) && ce(t.more).length ? { more: ce(t.more) } : {},
      ...typeof t.at == "number" ? { at: Math.floor(t.at) } : {},
      ...!V(n) && V(t.memberOf) ? { memberOf: V(t.memberOf) } : {},
      ...typeof t.device == "string" && /^[0-9a-f]{32}$/u.test(t.device) ? { device: t.device } : {},
      ...t.deviceGrant ? { deviceGrant: t.deviceGrant } : {},
      ...t.vr === !0 && !t.deviceGrant && !t.permissions ? { vr: !0 } : {},
      ...H(t.relays).length ? { relays: H(t.relays) } : {},
      ...typeof t.checkedAt == "number" ? { checkedAt: Math.floor(t.checkedAt) } : {},
      ...typeof t.seenAt == "number" ? { seenAt: Math.floor(t.seenAt) } : {},
      ...t.signedPass?.length ? { signedPass: t.signedPass.filter((d) => Number.isFinite(d)).slice(-Ee.passKept) } : {},
      ...t.permissions && t.signedSensitive ? { signedSensitive: t.signedSensitive.filter((d) => Number.isFinite(d)).slice(-jt.sensitive.hourly) } : {}
    }), c = await crypto.subtle.encrypt({ name: "AES-GCM", iv: s }, a, new TextEncoder().encode(i)), l = { v: 1, iv: tc(s), ciphertext: tc(new Uint8Array(c)) };
    return await e.set(at + n, JSON.stringify(l)), !0;
  } catch {
    return !1;
  }
}
const oc = "bitlogin:signer-grants-open-since:v1";
async function Rg(e, t) {
  const o = await e.get(oc), n = Number(o);
  if (o !== void 0 && Number.isSafeInteger(n) && n > 0 && n <= t + 600) return n;
  const r = Math.floor(t);
  return await e.set(oc, String(r)), r;
}
async function j(e, t, o) {
  const n = jn(t);
  if (!n || typeof e.getOrCreateDeviceKey != "function") return null;
  try {
    const r = await Rg(e, o), s = await e.get(at + n);
    if (!s) return null;
    const a = JSON.parse(s);
    if (a.v !== 1 || typeof a.iv != "string" || typeof a.ciphertext != "string") return null;
    const i = await e.getOrCreateDeviceKey(Ku), c = await crypto.subtle.decrypt({ name: "AES-GCM", iv: rc(nc(a.iv)) }, i, rc(nc(a.ciphertext))), l = JSON.parse(new TextDecoder().decode(c)), d = (O) => typeof O == "number" && Number.isFinite(O) && O > 0 ? Math.floor(O) : void 0, y = Ht(l.profile), f = l.permissions === void 0 ? void 0 : qt(l.permissions);
    if (f === null || f && (V(n) || !Gt(n, f)))
      return await e.delete(at + n), null;
    const p = (O, N) => Array.isArray(O) ? O.filter((I) => typeof I == "number" && Number.isFinite(I)).slice(-N) : [];
    if (l.site !== n || typeof l.key != "string" || !Kg.test(l.key) || typeof l.until != "number") return null;
    const g = !f && !V(n) && ce(l.more).includes("messages") || l.deviceGrant !== void 0;
    if (!(g ? l.until > o : l.until >= Ee.openUntil || l.until > r) || l.until > Ee.openUntil)
      return await e.delete(at + n), null;
    const m = g ? l.until : Ee.openUntil, E = Uint8Array.from(l.key.match(/.{2}/gu) ?? [], (O) => Number.parseInt(O, 16));
    let S;
    if (l.deviceGrant !== void 0) {
      if (!rh(l.deviceGrant, _(E), n, o))
        return E.fill(0), await e.delete(at + n), null;
      S = l.deviceGrant;
    }
    const k = {
      site: n,
      ...S ? { deviceGrant: S } : {},
      ...l.vr === !0 && !S && l.permissions === void 0 ? { vr: !0 } : {},
      everydayPrivateKey: Uint8Array.from(l.key.match(/.{2}/gu) ?? [], (O) => Number.parseInt(O, 16)),
      until: m,
      ...typeof l.name == "string" && l.name ? { name: l.name.slice(0, 48) } : {},
      ...y ? { profile: y } : {},
      signed: p(l.signed, f ? jt.public.hourly : Ee.signedKept),
      ...p(l.signedPass, Ee.passKept).length ? { signedPass: p(l.signedPass, Ee.passKept) } : {},
      ...!f && !V(n) && ce(l.more).length ? { more: ce(l.more) } : {},
      ...d(l.at) ? { at: d(l.at) } : {},
      ...!V(n) && V(l.memberOf) ? { memberOf: V(l.memberOf) } : {},
      ...typeof l.device == "string" && /^[0-9a-f]{32}$/u.test(l.device) ? { device: l.device } : {},
      ...H(l.relays).length ? { relays: H(l.relays) } : {},
      ...d(l.checkedAt) ? { checkedAt: d(l.checkedAt) } : {},
      ...d(l.seenAt) ? { seenAt: d(l.seenAt) } : {},
      ...f ? { permissions: f, signedSensitive: p(l.signedSensitive, jt.sensitive.hourly) } : {}
    };
    return m !== l.until && await Oe(e, k, o), k;
  } catch {
    return null;
  }
}
function Og(e) {
  return e.app && e.family ? [{ site: e.site, permissions: e.app.permissions, memberOf: e.family }, { site: e.family }] : e.family ? [{ site: e.family }] : e.app ? [{ site: e.site, permissions: e.app.permissions }] : [{ site: e.site, ...e.more.length ? { more: ce(e.more) } : {} }];
}
function Tg(e, t) {
  return e && e.permissions && !t ? null : e;
}
async function Tt(e, t) {
  const o = jn(t);
  if (o)
    try {
      await e.delete(at + o);
    } catch {
    }
}
async function Ng(e) {
  return typeof e.keys != "function" ? [] : (await e.keys(at)).map((t) => t.slice(at.length)).filter((t) => !!jn(t));
}
function sc(e) {
  return { ...e, everydayPrivateKey: Ru(e.everydayPrivateKey) };
}
function ac(e) {
  const t = e;
  if (!t || typeof t != "object" || typeof t.site != "string" || !jn(t.site) || typeof t.everydayPrivateKey != "string" || !/^[0-9a-f]{64}$/u.test(t.everydayPrivateKey) || typeof t.until != "number" || !Number.isFinite(t.until)) return null;
  const o = Array.isArray(t.signed) ? t.signed.filter((n) => typeof n == "number" && Number.isFinite(n)) : [];
  return { ...t, site: t.site, until: t.until, signed: o, everydayPrivateKey: Uint8Array.from(t.everydayPrivateKey.match(/.{2}/gu), (n) => Number.parseInt(n, 16)) };
}
const Ou = "bitlogin:signer-handoff:v1", Cg = /* @__PURE__ */ new Set(["configure", "getPublicKey", "getSessionStatus", "logout", "handoffBegin", "handoffAccept", "roomPass", "signerCheck", "signerForget", "signerKeep", "signerRestore", "signerCount"]), Mg = ["payListing", "payProfile", "unlockAuth", "receiptsLoad", "receiptsKeep", "paySettingsSave", "nip44Decrypt"], Ig = ["profileContent", "guestListFind", "guestListSign", "vrProposeCheck", "vrDelete"], Dg = /* @__PURE__ */ new Set(["ecashLoad", "ecashPeek", "ecashRoll", "ecashBegun", "ecashFunding", "driveLoad", "drivePeek", "driveSave", "blossomAuth", "blossomServers", "paySettingsLoad", "vrOff", "vrNotice", ...Mg, ...Ig]);
function Lg(e, t, o) {
  const n = t ?? {};
  return e === "paySettingsSave" ? !("limitSats" in n) && ["addOrder", "removeOrder", "paidPart", "triedPart"].filter((r) => r in n).length === 1 : e === "nip44Decrypt" ? typeof n.peerPublicKey == "string" && o(n.peerPublicKey) : !0;
}
const ic = /* @__PURE__ */ new Set([
  "configure",
  "getPublicKey",
  "signEvent",
  "getSessionStatus",
  "logout",
  "handoffBegin",
  "handoffAccept",
  // A headset signed in from a phone (docs/pair-a-headset.md): begun, heard and cancelled in its signer frame, which
  // may be a guest's. What arrives is opened as a hand-off is.
  "pairBegin",
  "pairPoll",
  "pairCancel",
  // A guest's phrase sealed to the phone that will secure it ("Create an account using Phone"): only a guest's
  // session, only for its own family's guest, and the page that asks never reads it.
  "guestSeal",
  // The receipts BitLogin's page handed this site's signer, kept beside its grant (docs/paying.md; owner, 2026-11-21).
  "signerHold",
  "signerHeld",
  // What an approved application may ask beyond signing (§SW9.5). Each is refused unless the session carries a
  // permission set, and then held to it (cryptoWorker.ts).
  "appEncrypt",
  "appDecrypt",
  "appDecryptEvent",
  // A room pass for the site the hand-off was sealed for, built whole in the worker (§SW16).
  "roomPass",
  // What a world keeps for its visitor (NSWP-12): written, found and opened for the site the session serves.
  "worldSave",
  "worldFind",
  "worldOpen",
  // One person followed or unfollowed, for a world the user let do that (NSWP-14; embedded/follows.ts).
  "worldFollow",
  // One thing a world offers, put in its visitor's bag (embedded/bag.ts).
  "worldBagAdd",
  // A score on one of a world's boards, built whole in the worker (embedded/scores.ts).
  "worldScore",
  // An achievement held in a world, built whole in the worker (embedded/achievements.ts).
  "worldAchieve",
  // Private messages sealed and opened, and where they reach the user, for a world let do that (embedded/messages.ts).
  "worldSeal",
  "worldUnwrap",
  "worldReach",
  // A relay that asked Messages to sign in (docs/message-relay-sign-in.md): built whole, for a world let do messages.
  "messagesAuth",
  // Your sessions relay (docs/sessions-relay.md): only for a world at the relay's own address, which the worker checks
  // against the setting kept with the account; a message only to a session heard, and only those opened.
  "sessionsAuth",
  "sessionsSeal",
  "sessionsOpen",
  // Asking the user's relays whether this site was taken back (docs/take-back.md). It reads one record and the
  // user's relay list, and can only end the grant or leave it be.
  "signerCheck",
  // Listening, while its page is visible, for a take-back made elsewhere (2026-12-04): its own grant's relays only.
  "signerWatch",
  // Carrying a guest from BitPortal's old address to its new one (embedded/carry.ts), between BitLogin's own frames.
  "carryReady",
  "carrySeal",
  "carryOpen",
  // Remembering a site, so the user is not asked on every page load (signerGrant.ts).
  "signerKeep",
  "signerRestore",
  // Allow in VR (docs/vr-way.md): held whole in the worker: a family whose code is ours, and either the pairing's own
  // grant with the VR way chosen, or the family's own guest. Not on VR_ACTIONS, as a guest has no VR way.
  "vrAllowMore",
  "vrAllowApp",
  "signerCount",
  "signerForget",
  // "Don't ask again in this world" (docs/no-allow.md NA2), for the world's own site and account only.
  "noAskSet"
]), vs = /^[0-9a-f]{64}$/;
function xg(e) {
  return Array.from(e, (t) => t.toString(16).padStart(2, "0")).join("");
}
function Ug(e) {
  return Uint8Array.from(e.match(/.{2}/g) ?? [], (t) => Number.parseInt(t, 16));
}
const Tu = /^[0-9a-f]{32}$/u;
function cc(e, t, o, n, r = {}) {
  if (!vs.test(t)) throw new Error("The hand-off has no usable recipient key.");
  if (e.length !== 32) throw new Error("No identity is unlocked in this session.");
  let s = null;
  if (n !== void 0) {
    const f = Ie(n.site), p = qt(n.permissions);
    if (!f || !p || !Gt(f, p)) throw new Error("That is not a permission set an application may be given.");
    s = { site: f, permissions: p };
  }
  const a = r.site === void 0 ? "" : Ie(r.site);
  if (r.site !== void 0 && (!a || s && s.site !== a)) throw new Error("The hand-off names no usable site.");
  const i = Ht(r.profile), c = !!a && r.visitOnly !== !0 && r.remember === !0, l = r.family === void 0 ? "" : V(r.family);
  if (r.family !== void 0 && (!l || s && !De(l) || !c || !ie(a, l))) throw new Error("That is not a family this site may be allowed as.");
  const d = ce(r.more);
  if (r.more !== void 0 && (d.length === 0 || !a || s || l)) throw new Error("That is not something this site may be let do.");
  if (r.vr !== void 0 && (r.vr !== !0 || r.deviceGrant !== void 0 || s || !a || !pl(a, l || void 0))) throw new Error("VR way isn't offered for this.");
  if (r.deviceGrant !== void 0 && !hl(r.deviceGrant, { device: _(e), site: a, now: Date.now() / 1e3 }).ok) throw new Error("That device grant isn't for this key and this site.");
  const y = new B(o.slice());
  try {
    const f = JSON.stringify({ v: 1, purpose: Ou, key: xg(e), ...s ? { app: s } : {}, ...a ? { site: a } : {}, ...i ? { profile: i } : {}, ...c ? { remember: !0 } : {}, ...typeof r.at == "number" && Number.isFinite(r.at) ? { at: Math.floor(r.at) } : {}, ...H(r.relays).length ? { relays: H(r.relays) } : {}, ...l ? { family: l } : {}, ...d.length ? { more: d } : {}, ...typeof r.device == "string" && Tu.test(r.device) ? { device: r.device } : {}, ...r.deviceGrant !== void 0 ? { deviceGrant: r.deviceGrant } : {}, ...r.vr === !0 ? { vr: !0 } : {} });
    return { senderPublicKey: y.getPublicKey(), payload: y.nip44Encrypt(t, f) };
  } finally {
    y.destroy();
  }
}
function Nu(e, t) {
  if (!e || !vs.test(e.senderPublicKey) || typeof e.payload != "string")
    throw new Error("That is not a signer hand-off.");
  const o = new B(t.slice());
  let n;
  try {
    n = o.nip44Decrypt(e.senderPublicKey, e.payload);
  } catch {
    throw new Error("The hand-off could not be opened.");
  } finally {
    o.destroy();
  }
  let r;
  try {
    r = JSON.parse(n);
  } catch {
    throw new Error("The hand-off could not be read.");
  }
  if (r.v !== 1 || r.purpose !== Ou || typeof r.key != "string" || !vs.test(r.key))
    throw new Error("That is not a signer hand-off.");
  const s = Ug(r.key);
  try {
    _(s);
  } catch {
    throw s.fill(0), new Error("The hand-off carried an unusable key.");
  }
  const a = r.site === void 0 ? null : Ie(r.site);
  if (a === "")
    throw s.fill(0), new Error("The hand-off names no usable site.");
  const i = Ht(r.profile), c = r.remember === !0 && !!a, l = typeof r.at == "number" && Number.isFinite(r.at) && r.at > 0 ? Math.floor(r.at) : null, d = H(r.relays), y = r.family === void 0 ? null : V(r.family);
  if (y === "" || y && (r.app !== void 0 && !De(y) || !c || !ie(a, y)))
    throw s.fill(0), new Error("The hand-off names a family it cannot be kept for.");
  const f = ce(r.more);
  if (r.more !== void 0 && (f.length === 0 || !a || y || r.app !== void 0))
    throw s.fill(0), new Error("The hand-off carries something this site may not be let do.");
  const p = typeof r.device == "string" && Tu.test(r.device) ? { device: r.device } : {};
  if (r.deviceGrant !== void 0) {
    const m = a ? hl(r.deviceGrant, { device: _(s), site: a, now: Date.now() / 1e3 }) : null;
    if (!m?.ok || r.app !== void 0 || m.origin !== (y || a))
      throw s.fill(0), new Error("The hand-off's device grant isn't for this key and this site.");
    p.deviceGrant = r.deviceGrant;
  }
  if (r.vr !== void 0) {
    if (r.vr !== !0 || r.deviceGrant !== void 0 || r.app !== void 0 || !a || !pl(a, y || void 0))
      throw s.fill(0), new Error("The hand-off asks for VR way where it isn't offered.");
    p.vr = !0;
  }
  if (r.app === void 0) return { key: s, app: null, site: a, profile: i, remember: c, at: l, relays: d, family: y, more: f, ...p };
  const h = r.app, g = h && typeof h == "object" ? Ie(h.site) : "", v = h && typeof h == "object" ? qt(h.permissions) : null;
  if (!g || !v || !Gt(g, v) || a && a !== g)
    throw s.fill(0), new Error("The hand-off carried a permission set that cannot be read.");
  return { key: s, app: { site: g, permissions: v }, site: g, profile: i, remember: c, at: l, relays: d, family: y, more: [], ...p };
}
const $o = "To turn off BitLogin inside VR: https://bitlogin.network/sites/#vr-off", $g = (e) => {
  try {
    return new URL(e).host;
  } catch {
    return e;
  }
}, Bg = { follows: "change who you follow", messages: "send and read your private messages", items: "put things it offers in your bag" }, lc = "To take it back: https://bitlogin.network/sites/";
function Fg(e, t) {
  const o = $g(t);
  if ("app" in e) {
    const r = e.as.replace(/\s+/gu, " ").trim().slice(0, 80), s = e.app.replace(/\s+/gu, " ").trim().slice(0, 80);
    return `You allowed ${s ? `${s} at ${o}` : o} in VR${r ? `, as ${r},` : ""} to act as you, as it asked. ${lc} ${$o}`;
  }
  if ("allowed" in e) {
    const r = e.allowed.map((a) => Bg[a]).filter(Boolean), s = e.as.replace(/\s+/gu, " ").trim().slice(0, 80);
    return `You allowed ${o} in VR${s ? `, as ${s},` : ""} to ${r.join(" and ") || "do more"}. ${lc} ${$o}`;
  }
  return `${"shown" in e ? `${o} was shown your receipt for ${e.shown.replace(/\s+/gu, " ").slice(0, 80)}, which you bought elsewhere.` : "changed" in e ? `Your ${e.changed === "profile" ? "profile" : "relay list"} was changed in ${o}.` : "deleted" in e ? `${e.deleted} ${e.deleted === 1 ? "thing" : "things"} you published ${e.deleted === 1 ? "was" : "were"} deleted in ${o}.` : "paid" in e ? `You paid ${e.paid} sats in ${o}.` : "token" in e ? `You sent ${e.token} sats as a token in ${o}.` : `You bought ${e.bought.title.replace(/\s+/gu, " ").slice(0, 80)} for ${e.bought.sats} sats in ${o}.`} ${$o}`;
}
function qg(e, t, o) {
  const n = e.getPublicKey(), r = Math.floor(o), s = { kind: 14, pubkey: n, created_at: r, tags: [["p", n]], content: t }, a = { ...s, id: Hs(s) }, i = e.signEvent({ kind: 13, created_at: r, tags: [], content: e.nip44Encrypt(n, JSON.stringify(a)) }), c = new B(se());
  try {
    const l = Math.floor(crypto.getRandomValues(new Uint32Array(1))[0] % 172800);
    return c.signEvent({ kind: 1059, created_at: r - l, tags: [["p", n]], content: c.nip44Encrypt(n, JSON.stringify(i)) });
  } finally {
    c.destroy?.();
  }
}
const Gg = 22242, ms = 30078, bs = "bitlogin-sessions-relay", ks = 14, Cu = 13, Vg = 1059, uc = /^[0-9a-f]{64}$/u, qr = {
  /** The most characters in one message either way: a session's replies can be long. */
  chars: 64e3,
  /** A wrap handed over to be opened is not read past this many characters (the relay closes past 256 KB). */
  wrapChars: 262144,
  /** A challenge's length, at most. */
  challengeChars: 256
}, Wg = { burst: 10, perMs: 6e4, hourly: 60 }, Jg = { burst: 20, perMs: 6e4, hourly: 120 }, jg = { burst: 600, perMs: 6e4, hourly: 12e3 };
function Hg(e) {
  if (e === "localhost" || e.endsWith(".localhost") || e === "[::1]" || /^[a-z0-9-]+(\.[a-z0-9-]+)*\.(local|lan|home\.arpa)$/u.test(e)) return !0;
  const t = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/u.exec(e)?.slice(1).map(Number);
  if (!t || t.some((r) => r > 255)) return !1;
  const [o, n] = t;
  return o === 127 || o === 10 || o === 192 && n === 168 || o === 172 && n >= 16 && n <= 31;
}
function $n(e) {
  if (typeof e != "string" || e.length > 300) return "";
  let t;
  try {
    t = new URL(e.trim());
  } catch {
    return "";
  }
  if (t.protocol !== "wss:" || t.username || t.password || t.search || t.hash || e.includes("?") || e.includes("#")) return "";
  const o = t.hostname.toLowerCase();
  if (!Hg(o)) return "";
  const n = t.pathname.replace(/\/+$/u, "");
  return `wss://${o}${t.port ? `:${t.port}` : ""}${n}`;
}
function Yg(e) {
  const t = $n(e);
  if (!t) return "";
  const o = new URL(t);
  return `https://${o.hostname}${o.port ? `:${o.port}` : ""}`;
}
function Qg(e) {
  return typeof e != "string" || e.length < 1 || e.length > qr.challengeChars ? "" : /^[\x21-\x7e]+$/u.test(e) ? e : "";
}
function zg(e, t, o) {
  const n = $n(e), r = Qg(t.challenge);
  return !n || !r || $n(t.relay) !== n ? null : { kind: Gg, created_at: Math.floor(o), tags: [["relay", n], ["challenge", r]], content: "" };
}
const Xg = (e) => e.tags.some((t) => t[0] === "nswp-session" && t[1] === "start");
class Zg {
  keys = /* @__PURE__ */ new Set();
  has(t) {
    return this.keys.has(t);
  }
  add(t) {
    this.keys.size < 200 && this.keys.add(t);
  }
  clear() {
    this.keys.clear();
  }
}
function ev(e, t, o) {
  const n = e.getPublicKey();
  if (typeof o.to != "string" || !uc.test(o.to) || o.to === n || !t.has(o.to) || typeof o.text != "string" || o.text.trim() === "" || o.text.length > qr.chars || o.replyTo !== void 0 && (typeof o.replyTo != "string" || !uc.test(o.replyTo))) return null;
  const r = [["p", o.to], ...typeof o.replyTo == "string" ? [["e", o.replyTo, "", "reply"]] : []], s = { kind: ks, pubkey: n, created_at: Math.floor(o.nowSeconds), tags: r, content: o.text }, a = { ...s, id: Hs(s) }, i = JSON.stringify(a), c = (l) => e.signEvent({ kind: Cu, created_at: Math.floor(o.nowSeconds), tags: [], content: e.nip44Encrypt(l, i) });
  return { message: a, seals: [c(o.to), c(n)] };
}
function tv(e, t, o) {
  const n = e.getPublicKey();
  if (!o || typeof o != "object") return { refused: "not-a-wrap" };
  const r = o;
  if (r.kind !== Vg || typeof r.content != "string" || r.content.length > qr.wrapChars || !Array.isArray(r.tags) || r.tags.length > 20) return { refused: "not-a-wrap" };
  if (!C(o) || !o.tags.some((d) => d[0] === "p" && d[1] === n)) return { refused: "not-a-wrap" };
  let s, a;
  try {
    if (s = JSON.parse(e.nip44Decrypt(o.pubkey, o.content)), !C(s) || s.kind !== Cu || s.tags.length !== 0) return { refused: "not-a-wrap" };
    a = JSON.parse(e.nip44Decrypt(s.pubkey, s.content));
  } catch {
    return { refused: "not-a-wrap" };
  }
  const i = a;
  if (!i || typeof i != "object" || i.kind !== ks || i.pubkey !== s.pubkey || typeof i.pubkey != "string") return { refused: "not-a-wrap" };
  if (typeof i.content != "string" || i.content.length > qr.chars || typeof i.created_at != "number" || !Number.isInteger(i.created_at) || !Array.isArray(i.tags) || i.tags.length > 50) return { refused: "not-a-wrap" };
  if (!i.tags.every((d) => Array.isArray(d) && d.length <= 8 && d.every((y) => typeof y == "string" && y.length <= 1e3))) return { refused: "not-a-wrap" };
  const c = { kind: ks, pubkey: i.pubkey, created_at: i.created_at, tags: i.tags, content: i.content, id: "" };
  c.id = Hs({ kind: c.kind, pubkey: c.pubkey, created_at: c.created_at, tags: c.tags, content: c.content });
  const l = i.tags.filter((d) => d[0] === "p").map((d) => d[1]);
  return i.pubkey === n ? l.length > 0 && l.every((d) => typeof d == "string" && t.has(d)) ? { message: c } : { refused: "not-sessions" } : l.includes(n) ? t.has(i.pubkey) ? { message: c } : Xg(c) ? (t.add(i.pubkey), { message: c }) : { refused: "not-sessions" } : { refused: "not-a-wrap" };
}
const Mu = "bitlogin:sessions-relay:v1:", nv = { relay: "", on: !1, at: 0 };
function Iu(e, t) {
  if (!e || typeof e != "object") return null;
  const o = e, n = o.relay === "" ? "" : $n(o.relay);
  return o.relay !== "" && !n ? null : { relay: n, on: o.on === !0 && n !== "", at: typeof o.at == "number" && Number.isFinite(o.at) ? o.at : t };
}
async function Du({ signer: e, store: t }) {
  const o = e.getPublicKey();
  try {
    const n = await t.get(Mu + o);
    return n ? Iu(JSON.parse(e.nip44Decrypt(o, n)), 0) : null;
  } catch {
    return null;
  }
}
const Lu = ({ signer: e, store: t }, o) => t.set(Mu + e.getPublicKey(), e.nip44Encrypt(e.getPublicKey(), JSON.stringify(o)));
async function xu(e) {
  const { signer: t, relays: o } = e, n = t.getPublicKey();
  let r = await Du(e);
  const a = (await o.queryQuorum({ kinds: [ms], authors: [n], "#d": [bs], limit: 2 }, 3e3).catch(() => null))?.outcomes.flatMap((i) => i.events).filter((i) => i.kind === ms && i.pubkey === n && i.tags.some((c) => c[0] === "d" && c[1] === bs) && C(i)).sort((i, c) => c.created_at - i.created_at)[0];
  if (a) {
    let i = null;
    try {
      i = Iu(JSON.parse(t.nip44Decrypt(n, a.content)), a.created_at);
    } catch {
      i = null;
    }
    i && (!r || i.at > r.at) && (r = i, await Lu(e, r).catch(() => {
    }));
  }
  return r ?? nv;
}
async function rv(e, t) {
  const o = await Du(e), n = Math.max(e.now ?? Date.now() / 1e3, (o?.at ?? 0) + 1);
  let r;
  if (t.on === !1) r = { relay: o?.relay ?? "", on: !1, at: n };
  else {
    const d = $n(t.relay);
    if (!d) throw new Error("BitLogin keeps this to a wss:// relay on your own network.");
    r = { relay: d, on: !0, at: n };
  }
  await Lu(e, r);
  const { signer: s, relays: a } = e, i = s.getPublicKey(), c = s.signEvent({ kind: ms, created_at: Math.floor(n), tags: [["d", bs]], content: s.nip44Encrypt(i, JSON.stringify({ v: 1, ...r })) }), l = Z(await a.publishAll(c, 5e3).catch(() => [])) >= Math.min(2, a.relayUrls.length);
  return { ...r, saved: l };
}
const Ra = "bitlogin:no-ask:v1", Uu = 500, $u = /^[0-9a-f]{64}$/u;
function ov(e) {
  let t;
  try {
    t = typeof e == "string" ? JSON.parse(e) : null;
  } catch {
    return [];
  }
  return Array.isArray(t) ? t.filter((o) => !!o && typeof o == "object" && Ie(o.site) === o.site && $u.test(String(o.pubkey)) && Number.isFinite(o.at)).map((o) => ({ site: o.site, pubkey: o.pubkey, at: Math.floor(o.at) })).slice(0, Uu) : [];
}
async function co(e) {
  return ov(await e.get(Ra).catch(() => {
  }));
}
const sv = (e, t, o) => e.some((n) => n.site === t && n.pubkey === o);
async function av(e, t, o, n) {
  if (Ie(t) !== t || !$u.test(o)) return !1;
  const r = (await co(e)).filter((s) => !(s.site === t && s.pubkey === o));
  return await e.set(Ra, JSON.stringify([{ site: t, pubkey: o, at: Math.floor(n) }, ...r].slice(0, Uu))), !0;
}
async function iv(e, t, o) {
  const n = await co(e);
  await e.set(Ra, JSON.stringify(n.filter((r) => !(r.site === t && (o === void 0 || r.pubkey === o)))));
}
const Bu = 38e3, Fu = "38172", cv = ["https://testnut.cashu.space", "https://nofees.testnut.cashu.space"], lv = 8;
function uv(e, t, o = 10) {
  const n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
  for (const s of e)
    if (!(s.kind !== Bu || !s.tags.some((a) => a[0] === "k" && a[1] === Fu)))
      for (const a of s.tags) {
        if (a[0] !== "u" || a[2] !== void 0 && a[2] !== "cashu") continue;
        const i = ut(a[1]);
        if (!i || !i.startsWith("https://") || cv.includes(i)) continue;
        const c = r.get(s.pubkey) ?? /* @__PURE__ */ new Set();
        !c.has(i) && c.size >= lv || (c.add(i), r.set(s.pubkey, c), (n.get(i) ?? n.set(i, /* @__PURE__ */ new Set()).get(i)).add(s.pubkey));
      }
  return [...n].map(([s, a]) => ({ mint: s, by: a.size, byFollowed: [...a].filter((i) => t.has(i)).length })).filter((s) => s.by >= 2 || s.byFollowed >= 1).sort((s, a) => a.byFollowed - s.byFollowed || a.by - s.by || s.mint.localeCompare(a.mint)).slice(0, o);
}
const Es = 30078, Ss = "bitlogin-receipt:", Gr = 300, Vr = "bitlogin:receipts:v1:";
function Oa(e, t) {
  const o = e, n = o?.event;
  if (!n || typeof n != "object" || n.kind !== 30078 || typeof n.content != "string" || n.content.length > 8e3 || !Array.isArray(n.tags) || !C(n)) return null;
  try {
    if (JSON.parse(n.content).buyerPubkey !== t) return null;
  } catch {
    return null;
  }
  return {
    event: { id: n.id, pubkey: n.pubkey, created_at: n.created_at, kind: n.kind, tags: n.tags.map((r) => r.map(String)), content: n.content, sig: n.sig },
    title: typeof o?.title == "string" ? o.title.slice(0, 80) : "",
    via: Dn(o?.via) || ""
  };
}
async function Ta(e, t) {
  const o = t.getPublicKey(), n = /* @__PURE__ */ new Map(), r = async (a) => {
    try {
      const i = await e.get(a);
      return i ? JSON.parse(t.nip44Decrypt(o, i)) : null;
    } catch {
      return null;
    }
  }, s = await r(Vr + o);
  for (const a of Array.isArray(s?.ids) ? s.ids.slice(0, Gr) : []) {
    if (typeof a != "string") continue;
    const i = await r(`${Vr}${o}:${a}`), c = Oa(i, o);
    c && c.event.id === a && n.set(a, { ...c, saved: i?.saved === !0 });
  }
  return n;
}
async function Na(e, t, o, n) {
  const r = t.getPublicKey(), s = (a) => t.nip44Encrypt(r, JSON.stringify(a));
  for (const a of n) {
    const i = o.get(a);
    i && await e.set(`${Vr}${r}:${a}`, s(i));
  }
  await e.set(Vr + r, s({ ids: [...o.keys()] }));
}
const Wr = (e, t) => ({
  receipts: [...e.values()].map(({ event: o, title: n, via: r }) => ({ event: o, title: n, via: r })).sort((o, n) => n.event.created_at - o.event.created_at),
  offline: t,
  unsaved: [...e.values()].some((o) => !o.saved)
});
async function qu(e, t) {
  const { signer: o, store: n, relays: r } = e, s = o.getPublicKey(), a = Math.floor(e.now ?? Date.now() / 1e3), i = [];
  for (const [c, l] of t) {
    if (l.saved) continue;
    const d = o.signEvent({ kind: Es, created_at: a, tags: [["d", Ss + c]], content: o.nip44Encrypt(s, JSON.stringify({ v: 1, event: l.event, title: l.title, via: l.via })) });
    Z(await r.publishAll(d, 6e3).catch(() => [])) >= Math.min(2, r.relayUrls.length) && (l.saved = !0, i.push(c));
  }
  i.length && await Na(n, o, t, i);
}
async function dv(e) {
  return Wr(await Ta(e.store, e.signer), !0);
}
async function yv(e) {
  const { signer: t, store: o, relays: n } = e, r = t.getPublicKey(), s = await Ta(o, t), a = await n.queryQuorum({ kinds: [Es], authors: [r], limit: 500 }, 6e3).catch(() => null);
  if (!a || a.respondedCount === 0) return Wr(s, !0);
  const i = /* @__PURE__ */ new Set(), c = [];
  for (const l of a.outcomes.flatMap((d) => d.events)) {
    if (l.kind !== Es || l.pubkey !== r || !C(l)) continue;
    const d = l.tags.find((f) => f[0] === "d")?.[1];
    if (typeof d != "string" || !d.startsWith(Ss)) continue;
    let y;
    try {
      y = Oa(JSON.parse(t.nip44Decrypt(r, l.content)), r);
    } catch {
      continue;
    }
    !y || y.event.id !== d.slice(Ss.length) || (i.add(y.event.id), !(s.has(y.event.id) || s.size >= Gr) && (s.set(y.event.id, { ...y, saved: !0 }), c.push(y.event.id)));
  }
  for (const [l, d] of s)
    i.has(l) !== d.saved && (d.saved = i.has(l), c.push(l));
  return await Na(o, t, s, c), await qu(e, s), Wr(s, !1);
}
async function fv(e, t) {
  const { signer: o, store: n } = e, r = o.getPublicKey(), s = Array.isArray(t) ? t.slice(0, Gr).map((c) => Oa(c, r)) : [];
  if (s.length === 0 || s.some((c) => !c)) throw new Error("That is not a receipt of this account's.");
  const a = await Ta(n, o), i = [];
  for (const c of s)
    if (!a.has(c.event.id)) {
      if (a.size >= Gr) throw new Error("This account keeps as many receipts as it can.");
      a.set(c.event.id, { ...c, saved: !1 }), i.push(c.event.id);
    }
  return await Na(n, o, a, i), await qu(e, a).catch(() => {
  }), Wr(a, !1);
}
const hv = 20, _s = (e) => (e.paid?.length ?? 0) > 0 || (e.tried?.length ?? 0) > 0;
function Ca(e, t) {
  const o = e.length - hv;
  if (o <= 0) return e;
  const n = e.filter((s) => s !== t).sort((s, a) => Number(_s(s)) - Number(_s(a)) || s.at - a.at), r = new Set(n.slice(0, o));
  return e.filter((s) => !r.has(s));
}
function Gu(e) {
  const t = e;
  if (!t || typeof t != "object") return null;
  const o = tl(t.listing);
  if (!o || typeof t.order != "string" || !/^order_[A-Za-z0-9_-]{12,80}$/u.test(t.order) || typeof t.key != "string" || !/^[A-Za-z0-9_-]{16,128}$/u.test(t.key)) return null;
  const n = Dn(t.service);
  if (!n) return null;
  const r = Ir(t.paid), s = Dr(t.tried);
  return { listing: o, order: t.order, key: t.key, service: n, title: typeof t.title == "string" ? t.title.slice(0, 80) : "", via: Dn(t.via) || "", client: typeof t.client == "string" && /^[0-9a-f]{64}$/u.test(t.client) ? t.client : "", at: typeof t.at == "number" && Number.isFinite(t.at) ? t.at : 0, ...r.length ? { paid: r } : {}, ...s.length ? { tried: s } : {} };
}
const Vu = (e) => Array.isArray(e) ? Ca(e.map(Gu).filter((t) => !!t)) : [], Ps = 30078, As = "bitlogin-pay-settings", Ma = "bitlogin:pay-settings:v1:";
async function Ia({ signer: e, store: t }) {
  const o = e.getPublicKey();
  try {
    const n = await t.get(Ma + o), r = n ? JSON.parse(e.nip44Decrypt(o, n)) : null;
    return r && typeof r.at == "number" ? { limitSats: na(r.limitSats), orders: Vu(r.orders), at: r.at, saved: r.saved === !0 } : null;
  } catch {
    return null;
  }
}
const Bt = ({ signer: e, store: t }, o) => t.set(Ma + e.getPublicKey(), e.nip44Encrypt(e.getPublicKey(), JSON.stringify(o)));
async function Ks(e, t) {
  const { signer: o, relays: n } = e, r = o.getPublicKey(), s = o.signEvent({ kind: Ps, created_at: Math.floor(t.at), tags: [["d", As]], content: o.nip44Encrypt(r, JSON.stringify({ v: 1, limitSats: t.limitSats, orders: t.orders, at: t.at })) });
  return Z(await n.publishAll(s, 5e3).catch(() => [])) >= Math.min(2, n.relayUrls.length);
}
function wv(e, t) {
  let o = !1;
  const n = e.orders.map((s) => {
    const a = t.orders.find((l) => l.order === s.order);
    if (!a) return s;
    const i = Ir([...a.paid ?? [], ...s.paid ?? []]), c = Dr([...a.tried ?? [], ...s.tried ?? []]);
    return i.length === (s.paid ?? []).length && c.length === (s.tried ?? []).length ? s : (o = !0, { ...s, ...i.length ? { paid: i } : {}, ...c.length ? { tried: c } : {} });
  }), r = t.orders.filter((s) => _s(s) && !e.orders.some((a) => a.order === s.order));
  return !o && r.length === 0 ? null : { ...e, orders: Ca([...r, ...n]) };
}
async function Wu(e) {
  const t = await e.store.get(Ma + e.signer.getPublicKey()).catch(() => "unread"), o = t ? await Ia(e) : null;
  return t && !o?.saved ? null : { limitSats: o?.limitSats ?? ta.default, orders: o?.orders ?? [], unsaved: !1 };
}
async function pv(e) {
  return await Wu(e) ?? Ju(e);
}
async function Ju(e) {
  const { signer: t, relays: o } = e, n = t.getPublicKey();
  let r = await Ia(e);
  const s = await o.queryQuorum({ kinds: [Ps], authors: [n], "#d": [As], limit: 2 }, 3e3).catch(() => null);
  if (s && s.respondedCount > 0) {
    const a = s.outcomes.flatMap((c) => c.events).filter((c) => c.kind === Ps && c.pubkey === n && c.tags.some((l) => l[0] === "d" && l[1] === As) && C(c)).sort((c, l) => l.created_at - c.created_at)[0];
    let i = null;
    try {
      const c = a ? JSON.parse(t.nip44Decrypt(n, a.content)) : null;
      c && (i = { limitSats: na(c.limitSats), orders: Vu(c.orders), at: typeof c.at == "number" ? c.at : a.created_at, saved: !0 });
    } catch {
      i = null;
    }
    if (i && (!r || i.at > r.at)) {
      const c = r && !r.saved ? wv(i, r) : null;
      r = c ? { ...c, at: Math.max(e.now ?? Date.now() / 1e3, i.at + 1), saved: !1 } : i, c && (r.saved = await Ks(e, r)), await Bt(e, r);
    } else r && (!r.saved || !i) && (r.saved = await Ks(e, r), await Bt(e, r));
  }
  return { limitSats: r?.limitSats ?? ta.default, orders: r?.orders ?? [], unsaved: !!r && !r.saved };
}
async function gv(e, t) {
  const o = t ?? {}, n = await Ia(e), r = { limitSats: n?.limitSats ?? ta.default, orders: n?.orders ?? [], at: e.now ?? Date.now() / 1e3, saved: !1 };
  if (o.limitSats !== void 0) {
    if (na(o.limitSats) !== o.limitSats) throw new Error("That is not a limit this wallet keeps.");
    r.limitSats = o.limitSats;
  } else if (o.addOrder !== void 0) {
    const s = Gu({ ...o.addOrder, at: r.at });
    if (!s) throw new Error("That is not an order this wallet can keep.");
    const a = r.orders.find((l) => l.order === s.order), i = Ir([...a?.paid ?? [], ...s.paid ?? []]);
    i.length && (s.paid = i);
    const c = Dr([...a?.tried ?? [], ...s.tried ?? []]);
    c.length && (s.tried = c), r.orders = Ca([...r.orders.filter((l) => !(l.listing === s.listing && l.service === s.service)), s], s);
  } else if (typeof o.removeOrder == "string")
    r.orders = r.orders.filter((s) => s.order !== o.removeOrder);
  else if (o.paidPart !== void 0) {
    const { order: s, part: a } = o.paidPart ?? {}, i = _h(a);
    if (!i) throw new Error("That is not a payment this wallet can keep.");
    const c = r.orders.find((l) => l.order === s);
    return c && (c.paid = Ir([...c.paid ?? [], i]), await Bt(e, r)), { limitSats: r.limitSats, orders: r.orders, unsaved: c ? !0 : !(n?.saved ?? !0) };
  } else if (o.triedPart !== void 0) {
    const { order: s, part: a } = o.triedPart ?? {}, i = Ph(a), c = r.orders.find((l) => l.order === s);
    if (!i || !c) throw new Error("That is not a payment this wallet can keep.");
    return c.tried = Dr([...c.tried ?? [], i]), await Bt(e, r), { limitSats: r.limitSats, orders: r.orders, unsaved: !0 };
  } else throw new Error("That is not a change this wallet keeps.");
  return await Bt(e, r), r.saved = await Ks(e, r).catch(() => !1), r.saved && await Bt(e, r), { limitSats: r.limitSats, orders: r.orders, unsaved: !r.saved };
}
const vv = "bitlogin/ecash-seed/v1", mv = "nut13";
function dc(e) {
  if (!(e instanceof Uint8Array) || e.length !== 32) throw new Error("An account key is 32 bytes.");
  return Pt(rn(_t(vv), e), mv, 64);
}
const Rs = (e) => Array.from(e, (t) => t.toString(16).padStart(2, "0")).join(""), ju = /^[0-9a-f]{16}$|^[0-9a-f]{66}$/u, Da = 2 ** 31 - 1, yc = Nh;
function La(e, t) {
  return typeof yc == "function" ? yc(e, t) : (o) => ({ secret: Oh(e, t, o), blindingFactor: Rh(e, t, o) });
}
function xa(e, t) {
  const o = e(t), n = new TextEncoder().encode(Rs(o.secret)), { r, B_: s } = Th(n, BigInt(`0x${Rs(o.blindingFactor)}`));
  return { secret: n, r, B_: s.toHex(!0) };
}
const Hu = (e) => {
  if (typeof e != "string" || !ju.test(e)) throw new Error("That is not a keyset id.");
  return e;
};
function bv(e, t, o, n) {
  const r = Hu(t);
  if (!Number.isSafeInteger(n) || n < 1 || n > 200) throw new Error("Between one and two hundred at a time.");
  if (!Number.isSafeInteger(o) || o < 1 || o + n > Da) throw new Error("That counter is out of range.");
  const s = La(e, r), a = [];
  for (let i = o; i < o + n; i++)
    try {
      a.push({ counter: i, id: r, B_: xa(s, i).B_ });
    } catch {
    }
  return a;
}
const fc = (e) => {
  if (!/^(?:[0-9a-f]{2})+$/u.test(e)) throw new Error("That is not hex.");
  return new Uint8Array(e.match(/../gu).map((t) => parseInt(t, 16)));
};
function Ua(e, t) {
  const o = t?.keys;
  if (!o || typeof o != "object" || Object.keys(o).length === 0 || Object.keys(o).length > 64) throw new Error("Those are not a keyset's keys.");
  if ((e.startsWith("00") ? Ii(o, { versionByte: 0 }) : Ii(o, { versionByte: 1, unit: t.unit ?? "sat", ...t.input_fee_ppk ? { input_fee_ppk: t.input_fee_ppk } : {}, ...t.final_expiry ? { expiry: t.final_expiry } : {} })) !== e) throw new Error("Those keys are not this keyset's.");
  return o;
}
function kv(e, t, o, n) {
  const r = Hu(t), s = Ua(r, o);
  if (!Array.isArray(n) || n.length > 1e3) throw new Error("At most a thousand at a time.");
  const a = n.map((l) => l?.counter);
  if (new Set(a).size !== a.length) throw new Error("Each counter is finished once.");
  const i = La(e, r), c = { id: r, keys: s };
  return n.map((l) => {
    if (!Number.isSafeInteger(l?.counter) || l.counter < 1 || l.counter >= Da || !Number.isSafeInteger(l.amount) || l.amount < 1 || typeof l.C_ != "string") throw new Error("That is not a signature for a counter.");
    const d = s[String(l.amount)];
    if (typeof d != "string") throw new Error("This keyset has no key for that amount.");
    const y = xa(i, l.counter);
    if (!(typeof l.dleq?.e == "string" && typeof l.dleq?.s == "string")) throw Object.assign(new Error("This mint doesn't prove what it signs."), { code: "no-dleq" });
    if (!Ah({ e: fc(l.dleq.e), s: fc(l.dleq.s) }, No(y.B_), No(l.C_), No(d))) throw new Error("That signature isn't proved to be the mint's.");
    return new Kh({ amount: Mi.from(l.amount), id: r, B_: y.B_ }, y.r, y.secret).toProof({ id: r, amount: Mi.from(l.amount), C_: l.C_ }, c);
  });
}
function Yu(e, t, o, n) {
  if (typeof t != "string" || !ju.test(t)) throw new Error("That is not a keyset id.");
  if (!Array.isArray(o) || o.length === 0 || o.length > 100) throw new Error("Between one and a hundred outputs.");
  if (!o.every((i) => Number.isSafeInteger(i) && i > 0 && i <= 2 ** 30)) throw new Error("Each output is a whole number of sats.");
  if (!Number.isSafeInteger(n) || n < 1 || n + o.length * 2 > Da) throw new Error("That counter is out of range.");
  const r = [], s = La(e, t);
  let a = n;
  for (const i of o)
    for (; ; ) {
      const c = a++;
      try {
        const l = xa(s, c);
        r.push({ amount: i, id: t, B_: l.B_, blindingFactor: l.r.toString(16).padStart(64, "0"), secret: Rs(l.secret), counter: c });
        break;
      } catch (l) {
        if (a - n > o.length * 2) throw l;
      }
    }
  return { outputs: r, next: a };
}
const lo = /^[0-9a-f]{16}$|^[0-9a-f]{66}$/u, At = (e) => {
  if (typeof e != "string" || !lo.test(e)) throw new Error("That is not a keyset id.");
  return e;
}, uo = (e, t) => `bitlogin:ecash-lane:v1:${e}:${At(t)}`, Ev = (e, t) => `bitlogin:ecash-trial-next:v1:${e}:${t}`, Qu = (e) => `bitlogin:ecash-counters:v1:${e}`, St = () => {
  const e = globalThis.navigator?.locks;
  return e && typeof e.request == "function" ? ((t, o) => e.request(t, o)) : null;
}, zu = "This browser can't keep two tabs from using the same counters, so the seed isn't used in it.", yo = (e, t, o) => e.lock ? e.lock(t, o) : Promise.reject(Object.assign(new Error(zu), { code: "no-seed-here" })), $a = (e) => `bitlogin:ecash-seed:${e}`;
async function fo(e, t) {
  const o = e.signer.getPublicKey(), n = await e.store.get(t);
  if (!n) return null;
  try {
    return JSON.parse(e.signer.nip44Decrypt(o, n));
  } catch {
    return null;
  }
}
async function un(e, t, o) {
  const n = e.signer.getPublicKey();
  await e.store.set(t, e.signer.nip44Encrypt(n, JSON.stringify(o)));
}
async function Hn(e, t) {
  return rl(await fo(e, uo(e.signer.getPublicKey(), t)));
}
const Yn = (e) => {
  if (!e.lock) throw Object.assign(new Error(zu), { code: "no-seed-here" });
};
async function Sv(e, t) {
  return Yn(e), Hn(e, t);
}
async function _v(e, t, o, n) {
  Yn(e);
  const r = e.seed();
  try {
    return bv(r, t, o, n);
  } finally {
    r.fill(0);
  }
}
async function Pv(e, t, o, n) {
  Yn(e);
  const r = At(t);
  await qa(e, r, o);
  const s = e.seed();
  try {
    return kv(s, r, o, n);
  } finally {
    s.fill(0);
  }
}
const Xu = (e) => ({ amount: e.amount, id: e.id, B_: e.B_, counter: e.counter }), Zu = (e) => `bitlogin:ecash-keypins:v1:${e}`, Os = /^[0-9a-f]{64}$/u, ed = (e) => {
  const t = Object.entries(e?.keys ?? {}).sort(([o], [n]) => Number(o) - Number(n) || o.localeCompare(n));
  return Array.from(_t(JSON.stringify(t)), (o) => o.toString(16).padStart(2, "0")).join("");
};
async function ho(e) {
  const t = await fo(e, Zu(e.signer.getPublicKey())), o = {};
  for (const [n, r] of Object.entries(t && typeof t == "object" ? t : {})) {
    if (!lo.test(n)) continue;
    typeof r == "string" && Os.test(r) && (o[n] = { hash: r, at: 0 });
    const s = r;
    s && typeof s == "object" && typeof s.hash == "string" && Os.test(s.hash) && Number.isSafeInteger(s.at) && s.at >= 0 && (o[n] = { hash: s.hash, at: s.at });
  }
  return o;
}
const Ba = (e, t) => un(e, Zu(e.signer.getPublicKey()), t), Av = "These aren't the keys this mint's keyset was first used with here.", hc = /* @__PURE__ */ new Map();
function Fa(e, t) {
  const o = e.signer.getPublicKey(), n = St();
  if (n) return n(`bitlogin:ecash-keypins:${o}`, t);
  const r = (hc.get(o) ?? Promise.resolve()).then(t, t);
  return hc.set(o, r.catch(() => {
  })), r;
}
async function qa(e, t, o) {
  Ua(t, o);
  const n = ed(o);
  return Fa(e, async () => {
    const r = await ho(e);
    if (r[t] && r[t].hash !== n) throw Object.assign(new Error(Av), { code: "pin-mismatch" });
    r[t] || await Ba(e, { ...r, [t]: { hash: n, at: Math.floor(Date.now() / 1e3) } });
  });
}
async function Kv(e, t, o) {
  const n = At(t);
  Ua(n, o);
  const r = { hash: ed(o), at: Math.floor(Date.now() / 1e3) };
  return Fa(e, async () => {
    const s = await ho(e), a = Math.max(r.at, (s[n]?.at ?? 0) + 1);
    return await Ba(e, { ...s, [n]: { hash: r.hash, at: a } }), { hash: r.hash, at: a };
  });
}
function Rv(e, t) {
  return Fa(e, async () => {
    const o = await ho(e), n = t.filter((r) => lo.test(r.keysetId) && Os.test(r.hash) && (!o[r.keysetId] || (r.at ?? 0) > o[r.keysetId].at));
    n.length && await Ba(e, { ...o, ...Object.fromEntries(n.map((r) => [r.keysetId, { hash: r.hash, at: r.at ?? 0 }])) });
  });
}
async function Ov(e, t, o) {
  const n = uo(e.signer.getPublicKey(), t), r = rl(o);
  if (!r) throw new Error("That is not a lane.");
  const s = await Hn(e, t);
  return s && (s.lane !== r.lane || r.next <= s.next) ? s : (await un(e, n, r), await Ga(e, t, r), r);
}
async function td(e) {
  const t = await fo(e, Qu(e.signer.getPublicKey())), o = {};
  for (const [n, r] of Object.entries(t && typeof t == "object" ? t : {}))
    if (!(!lo.test(n) || !r || typeof r != "object"))
      for (const [s, a] of Object.entries(r)) nl(Number(s)) && Number.isSafeInteger(a) && ((o[n] ??= {})[s] = a);
  return o;
}
const wc = /* @__PURE__ */ new Map();
async function Ga(e, t, o) {
  const n = e.signer.getPublicKey(), r = async () => {
    const i = await td(e), c = i[t] ??= {};
    (c[String(o.lane)] ?? 0) >= o.next || (c[String(o.lane)] = o.next, await un(e, Qu(n), i));
  }, s = St();
  if (s) return s(`bitlogin:ecash-counters:${n}`, r);
  const a = (wc.get(n) ?? Promise.resolve()).then(r, r);
  return wc.set(n, a.catch(() => {
  })), a;
}
function Tv(e, t, o) {
  const n = At(t);
  return nl(o) ? yo(e, $a(n), async () => {
    const r = await Hn(e, n);
    if (r) return r;
    const s = { lane: o, next: ry(o) };
    return await un(e, uo(e.signer.getPublicKey(), n), s), await Ga(e, n, s), s;
  }) : Promise.reject(new Error("That is not a lane."));
}
async function Nv(e, t, o, n) {
  Yn(e);
  const r = At(t);
  return await qa(e, r, n), yo(e, $a(r), async () => {
    const s = await Hn(e, r);
    if (!s) throw Object.assign(new Error("No lane is drawn for this keyset in this browser yet."), { code: "no-lane" });
    const a = e.seed();
    let i;
    try {
      i = Yu(a, r, o, s.next);
    } finally {
      a.fill(0);
    }
    if (i.next - 1 > ol(s.lane)) throw Object.assign(new Error("This lane is used up."), { code: "no-lane" });
    const c = { lane: s.lane, next: i.next };
    return await un(e, uo(e.signer.getPublicKey(), r), c), await Ga(e, r, c), { outputs: i.outputs.map(Xu), from: s.next, next: i.next };
  });
}
function Cv(e, t, o) {
  const n = At(t);
  return Number.isSafeInteger(o) ? yo(e, $a(n), async () => {
    const r = await Hn(e, n);
    return !r || o <= r.next ? r : Ov(e, n, { lane: r.lane, next: Math.min(o, ol(r.lane)) });
  }) : Promise.reject(new Error("That is not a counter."));
}
async function Mv(e, t, o) {
  Yn(e);
  const n = At(t);
  return await qa(e, n, o), yo(e, `bitlogin:ecash-trial:${n}`, async () => {
    const r = Ev(e.signer.getPublicKey(), n), s = await fo(e, r), a = Number.isSafeInteger(s?.next) && s.next >= si ? s.next : si;
    if (a > oy) throw new Error("Every trial counter of this keyset has been used.");
    const i = e.seed();
    let c;
    try {
      c = Yu(i, n, [1], a);
    } finally {
      i.fill(0);
    }
    return await un(e, r, { next: c.next }), Xu(c.outputs[0]);
  });
}
const pc = /* @__PURE__ */ new Map();
function je(e, t) {
  const o = e.getPublicKey(), n = St();
  if (n) return n(`bitlogin:ecash-local:${o}`, t);
  const r = (pc.get(o) ?? Promise.resolve()).then(t, t);
  return pc.set(o, r.catch(() => {
  })), r;
}
const nd = "bitlogin:ecash:v1:", Bn = (e) => e.startsWith("local:"), rd = () => `local:${Array.from(crypto.getRandomValues(new Uint8Array(8)), (e) => e.toString(16).padStart(2, "0")).join("")}`, Va = 5e3, gc = 86400;
function vc(e) {
  const t = /* @__PURE__ */ new Map();
  for (const o of e) {
    const n = o?.id;
    typeof n == "string" && !t.has(n) && t.set(n, o);
  }
  return [...t.values()];
}
async function Se(e, t) {
  const o = t.getPublicKey();
  try {
    const n = await e.get(nd + o);
    if (!n) return { wallet: null, tokens: [] };
    const r = JSON.parse(t.nip44Decrypt(o, n)), s = typeof r.wallet == "string" ? ra(r.wallet) : null, a = [];
    for (const c of Array.isArray(r.tokens) ? r.tokens : []) {
      const l = c, d = sl(l.proofs);
      typeof l.event == "string" && l.event.length <= 80 && ut(l.mint) && d?.length && a.push({ event: l.event, mint: ut(l.mint), proofs: d });
    }
    const i = Array.isArray(r.gone) ? r.gone.filter((c) => typeof c == "string" && /^[0-9a-f]{64}$/u.test(c)).slice(-Va) : [];
    return {
      wallet: s,
      tokens: a,
      ...Number.isSafeInteger(r.walletAt) ? { walletAt: r.walletAt } : {},
      ...r.walletUnsent === !0 ? { walletUnsent: !0 } : {},
      ...i.length ? { gone: i } : {},
      ...Number.isSafeInteger(r.readAt) && r.readAt > 0 ? { readAt: r.readAt } : {}
    };
  } catch {
    return { wallet: null, tokens: [] };
  }
}
async function dt(e, t, o) {
  const n = t.getPublicKey(), r = {
    wallet: o.wallet ? al(o.wallet) : null,
    tokens: o.tokens,
    ...o.walletAt ? { walletAt: o.walletAt } : {},
    ...o.walletUnsent ? { walletUnsent: !0 } : {},
    ...o.gone?.length ? { gone: o.gone.slice(-Va) } : {},
    ...o.readAt ? { readAt: o.readAt } : {}
  };
  await e.set(nd + n, t.nip44Encrypt(n, JSON.stringify(r)));
}
const Jr = (e, t) => Z(e) >= Math.min(2, t);
function od(e, t, o) {
  const n = e.getPublicKey();
  return e.signEvent({ kind: xt, created_at: Math.floor(o), tags: [], content: e.nip44Encrypt(n, dy(t)) });
}
function Iv(e) {
  const t = /* @__PURE__ */ new Set(), o = [];
  for (const n of e) {
    const r = n.proofs.filter((s) => !t.has(s.secret));
    for (const s of r) t.add(s.secret);
    r.length && o.push(r.length === n.proofs.length ? n : { ...n, proofs: r });
  }
  return o;
}
const yt = (e, t, o) => ({
  of: o,
  mints: e.wallet?.mints ?? [],
  tokens: Iv(e.tokens),
  offline: t,
  unsaved: e.tokens.some((n) => Bn(n.event)) || !!e.walletUnsent,
  ...e.wallet?.trials?.length ? { trials: e.wallet.trials } : {},
  ...e.wallet?.counters?.length ? { counters: e.wallet.counters } : {}
});
async function Fn(e) {
  return Object.entries(await ho(e).catch(() => ({}))).map(([t, o]) => ({ keysetId: t, hash: o.hash, ...o.at ? { at: o.at } : {} }));
}
async function wo(e) {
  const t = await td(e).catch(() => ({}));
  return Object.entries(t).flatMap(([o, n]) => Object.entries(n).map(([r, s]) => ({ keysetId: o, lane: Number(r), next: s })));
}
function sd(e, t) {
  return t ? !e || e.mints.join(`
`) !== t.mints.join(`
`) || !(t.trials ?? []).every((o) => (e.trials ?? []).some((n) => n.mint === o.mint && n.keysetId === o.keysetId && n.at >= o.at)) || !(t.pins ?? []).every((o) => (e.pins ?? []).some((n) => n.keysetId === o.keysetId && (n.at ?? 0) >= (o.at ?? 0))) ? !1 : (t.counters ?? []).every((o) => (e.counters ?? []).some((n) => n.keysetId === o.keysetId && n.lane === o.lane && n.next >= o.next)) : !0;
}
function qn(e, t, o = [], n = []) {
  const r = cy(e.trials, ...t.map((y) => y?.trials)), s = ly(e.counters, ...t.map((y) => y?.counters), o), a = uy(n, e.pins, ...t.map((y) => y?.pins)), { trials: i, counters: c, pins: l, ...d } = e;
  return { ...d, ...r.length ? { trials: r } : {}, ...s.length ? { counters: s } : {}, ...a.length ? { pins: a } : {} };
}
async function Dv(e, t) {
  const { signer: o, store: n, relays: r } = e, s = o.getPublicKey(), a = await wo(e), i = await Se(n, o);
  if (!i.wallet || sd(i.wallet, qn(i.wallet, [], a, await Fn(e)))) return null;
  const l = ((await r.queryQuorum({ kinds: [Ln], authors: [s], limit: 2 }, 4e3).catch(() => null))?.outcomes ?? []).flatMap((h) => h.events).filter((h) => h.kind === Ln && h.pubkey === s && C(h)).sort((h, g) => g.created_at - h.created_at || h.id.localeCompare(g.id))[0];
  let d = null;
  try {
    d = l ? ra(o.nip44Decrypt(s, l.content)) : null;
  } catch {
    d = null;
  }
  const y = await Fn(e), f = await je(o, async () => {
    const h = await Se(n, o);
    if (!h.wallet) return null;
    const g = !!d && !!l && l.created_at >= (h.walletAt ?? 0), v = qn(g ? d : h.wallet, [h.wallet, d], a, y), m = go(t, Math.max(h.walletAt ?? 0, l?.created_at ?? 0));
    return await dt(n, o, { ...h, wallet: v, walletAt: m, walletUnsent: !0 }), { wallet: v, at: m };
  });
  if (!f) return null;
  const p = await po(e, f.wallet, f.at);
  return je(o, async () => {
    const h = await Se(n, o);
    return p && h.walletAt === f.at && (delete h.walletUnsent, await dt(n, o, h)), h;
  });
}
async function po(e, t, o) {
  const n = e.signer.getPublicKey(), r = e.signer.signEvent({ kind: Ln, created_at: o, tags: [], content: e.signer.nip44Encrypt(n, al(t)) });
  return Jr(await e.relays.publishAll(r, 6e3).catch(() => []), e.relays.relayUrls.length);
}
async function Lv(e) {
  return yt(await Se(e.store, e.signer), !0, e.signer.getPublicKey());
}
async function xv(e) {
  const { signer: t, store: o, relays: n } = e, r = t.getPublicKey(), s = await Se(o, t), a = Math.floor(e.now ?? Date.now() / 1e3), i = !s.readAt || a - s.readAt >= gc || a < s.readAt, [c, l, d] = await Promise.all([
    n.queryQuorum({ kinds: [Ln], authors: [r], limit: 2 }, 5e3),
    n.queryQuorum({ kinds: [xt], authors: [r], limit: wt.tokens }, 6e3),
    // Deletions since a day before the last full read, which is at most a day old: older ones were seen then, and their
    // records are in `gone`. One missed (another device's clock off) is read at the next full read, and until then its
    // record's proofs are left to the mint's word at the check.
    n.queryQuorum({ kinds: [5], authors: [r], "#k": [String(xt)], limit: wt.tokens, ...i ? {} : { since: Math.max(0, s.readAt - gc) } }, 6e3)
  ]).catch(() => [null, null, null]);
  if (!l || !c || !d || l.respondedCount === 0) return yt(s, !0, r);
  const y = (P, T) => P.filter((Q) => Q.kind === T && Q.pubkey === r && C(Q)), f = (P) => {
    try {
      return t.nip44Decrypt(r, P.content);
    } catch {
      return null;
    }
  }, p = y(c.outcomes.flatMap((P) => P.events), Ln).sort((P, T) => T.created_at - P.created_at || P.id.localeCompare(T.id))[0], h = p && ra(f(p) ?? "") || null, v = !!s.wallet && (!p || (s.walletAt ?? 0) > p.created_at) ? s.wallet : h ?? s.wallet;
  h?.pins?.length && await Rv(e, h.pins).catch(() => {
  });
  const m = v ? qn(v, [h, s.wallet], await wo(e), await Fn(e)) : null, E = vc(l.outcomes.flatMap((P) => P.events)), S = new Set(s.gone ?? []), k = new Set(E.map((P) => P?.id).filter((P) => typeof P == "string" && !S.has(P))), O = vc(d.outcomes.flatMap((P) => P.events)).filter((P) => Array.isArray(P?.tags) && P.tags.some((T) => T[0] === "e" && typeof T[1] == "string" && k.has(T[1]))), N = y(O, 5).flatMap((P) => P.tags.filter((T) => T[0] === "e" && typeof T[1] == "string" && /^[0-9a-f]{64}$/u.test(T[1])).map((T) => T[1])), I = /* @__PURE__ */ new Set([...S, ...N]), x = /* @__PURE__ */ new Map();
  for (const P of y(E.filter((T) => !I.has(T.id)), xt)) x.set(P.id, P);
  const q = [...x.values()].flatMap((P) => {
    const T = sy(f(P) ?? "");
    return T ? [{ event: P.id, created_at: P.created_at, ...T }] : [];
  }), M = ay(q, I), U = new Set(M.map((P) => P.event)), oe = new Set(M.flatMap((P) => P.proofs.map((T) => T.secret))), W = new Set(q.flatMap((P) => P.del)), Pe = new Map(q.map((P) => [P.event, P.proofs.map((T) => T.secret)])), Ae = (P) => l.outcomes.every((T) => {
    const Q = new Set(T.events.map((ae) => ae.id));
    if (!Q.has(P)) return !0;
    const He = new Set([...Q].filter((ae) => ae !== P && U.has(ae)).flatMap((ae) => Pe.get(ae) ?? []));
    return (Pe.get(P) ?? []).every((ae) => He.has(ae));
  }), ye = q.filter((P) => !U.has(P.event) && !I.has(P.event) && !W.has(P.event) && P.proofs.length > 0 && P.proofs.every((T) => oe.has(T.secret)) && Ae(P.event));
  if (ye.length) {
    const P = t.signEvent({ kind: 5, created_at: Math.floor(e.now ?? Date.now() / 1e3), tags: [...ye.map((T) => ["e", T.event]), ["k", String(xt)]], content: "" });
    await n.publishAll(P, 6e3).catch(() => []);
  }
  const Qn = new Set(M.flatMap((P) => P.proofs.map((T) => T.secret)));
  let zn = Math.max(p?.created_at ?? 0, s.walletAt ?? 0) || void 0, ko = !1;
  if (m && !sd(h, m)) {
    const P = go(e.now ?? Date.now() / 1e3, zn);
    await po(e, m, P) ? zn = P : ko = !0;
  }
  const Za = [.../* @__PURE__ */ new Set([...s.gone ?? [], ...N])].slice(-Va), Kt = {
    wallet: m,
    tokens: [...M],
    ...zn ? { walletAt: zn } : {},
    ...ko ? { walletUnsent: ko } : {},
    ...Za.length ? { gone: Za } : {},
    ...i ? { readAt: a } : s.readAt ? { readAt: s.readAt } : {}
  }, Td = new Set(q.flatMap((P) => P.del));
  for (const P of s.tokens.filter((T) => !Bn(T.event))) {
    if (x.has(P.event) || I.has(P.event) || Td.has(P.event)) continue;
    const T = P.proofs.filter((Q) => !Qn.has(Q.secret));
    if (T.length !== 0) {
      for (const Q of T) Qn.add(Q.secret);
      Kt.tokens.push({ event: P.event, mint: P.mint, proofs: T });
    }
  }
  const Eo = /* @__PURE__ */ new Map();
  for (const P of s.tokens.filter((T) => Bn(T.event))) {
    const T = P.proofs.filter((Q) => !Qn.has(Q.secret));
    for (const Q of T) Qn.add(Q.secret);
    T.length && Eo.set(P.mint, [...Eo.get(P.mint) ?? [], ...T]);
  }
  const So = [];
  for (const [P, T] of Eo) for (let Q = 0; Q < T.length; Q += wt.proofsWritten) So.push({ mint: P, proofs: T.slice(Q, Q + wt.proofsWritten) });
  const Nd = e.now ?? Date.now() / 1e3, ei = So.map((P) => od(t, P, Nd)), Cd = await Promise.all(ei.map(async (P) => Jr(await n.publishAll(P, 6e3).catch(() => []), n.relayUrls.length)));
  for (const [P, T] of So.entries()) Kt.tokens.push({ event: Cd[P] ? ei[P].id : rd(), ...T });
  const Md = await je(t, async () => {
    const P = await Se(o, t), T = new Set(s.tokens.map((He) => He.event)), Q = new Set(Kt.tokens.flatMap((He) => He.proofs.map((ae) => ae.secret)));
    for (const He of P.tokens.filter((ae) => !T.has(ae.event))) {
      const ae = He.proofs.filter((_o) => !Q.has(_o.secret));
      ae.length && Kt.tokens.push({ ...He, proofs: ae });
      for (const _o of ae) Q.add(_o.secret);
    }
    return await dt(o, t, Kt), Kt;
  });
  return yt(Md, !1, r);
}
const go = (e, t) => Math.max(Math.floor(e), (t ?? 0) + 1);
async function ad(e, t) {
  return je(e.signer, async () => {
    const o = await Se(e.store, e.signer);
    if (o.walletAt !== t || !o.walletUnsent) return o;
    const n = { ...o };
    return delete n.walletUnsent, await dt(e.store, e.signer, n), n;
  });
}
async function Uv(e, t) {
  const { signer: o, store: n } = e, r = [...new Set((Array.isArray(t) ? t : []).map(ut).filter(Boolean))];
  if (r.length === 0 || r.length > wt.mints) throw new Error("Name between one and five mints, each an https address.");
  const s = await wo(e), a = await Fn(e), { wallet: i, at: c } = await je(o, async () => {
    const d = await Se(n, o), y = (d.wallet?.trials ?? []).filter((h) => r.includes(h.mint)), f = qn({ privkey: d.wallet?.privkey ?? e.newKey(), mints: r, ...y.length ? { trials: y } : {} }, [{ privkey: "", mints: [], ...d.wallet?.counters ? { counters: d.wallet.counters } : {}, ...d.wallet?.pins ? { pins: d.wallet.pins } : {} }], s, a), p = go(e.now ?? Date.now() / 1e3, d.walletAt);
    return await dt(n, o, { ...d, wallet: f, walletAt: p, walletUnsent: !0 }), { wallet: f, at: p };
  });
  if (!await po(e, i, c)) throw new Error("The wallet was saved in this browser, but no relay took it. Try again when you are online.");
  return yt(await ad(e, c), !1, e.signer.getPublicKey());
}
function Wa(e, t) {
  if (t !== void 0 && t !== e.getPublicKey()) throw new Error("Another account is signed in now, so nothing was changed.");
}
async function id(e, t, o) {
  const { signer: n, store: r, relays: s } = e;
  Wa(n, t.of);
  const a = e.now ?? Date.now() / 1e3, i = new Set(t.destroy.filter((k) => typeof k == "string" && k.length <= 80)), c = t.keep.map((k) => ({ mint: ut(k.mint), proofs: sl(k.proofs, 5e3) }));
  if (c.some((k) => !k.mint || !k.proofs)) throw new Error("That is not ecash this wallet can keep.");
  const l = await je(n, async () => {
    const k = await Se(r, n);
    {
      const x = /* @__PURE__ */ new Set();
      for (const q of k.tokens.filter((M) => !i.has(M.event))) {
        Bn(q.event) && q.proofs.length && q.proofs.every((M) => x.has(M.secret)) && i.add(q.event);
        for (const M of q.proofs) x.add(M.secret);
      }
    }
    const O = new Set(k.tokens.filter((x) => !i.has(x.event)).flatMap((x) => x.proofs.map((q) => q.secret))), N = c.flatMap((x) => {
      const q = [], M = x.proofs.filter((U) => !O.has(U.secret));
      for (let U = 0; U < M.length; U += wt.proofsWritten) q.push({ event: rd(), mint: x.mint, proofs: M.slice(U, U + wt.proofsWritten) });
      return q;
    }), I = {
      wallet: k.wallet,
      tokens: [...k.tokens.filter((x) => !i.has(x.event)), ...N],
      ...k.walletAt ? { walletAt: k.walletAt } : {},
      ...k.walletUnsent ? { walletUnsent: !0 } : {},
      ...k.gone?.length ? { gone: k.gone } : {},
      ...k.readAt ? { readAt: k.readAt } : {}
    };
    return await dt(r, n, I), { added: N, next: I };
  }), { added: d } = l;
  o?.(yt(l.next, !1, n.getPublicKey()));
  const y = [...i].filter((k) => !Bn(k)), f = d.map((k, O) => od(n, { mint: k.mint, proofs: k.proofs, ...y.length && O === 0 ? { del: y } : {} }, a)), p = n.getPublicKey(), h = t.history && Number.isSafeInteger(t.history.amount) && t.history.amount > 0 ? n.signEvent({ kind: Mr, created_at: Math.floor(a), tags: [], content: n.nip44Encrypt(p, iy({ ...t.history, created: f.map((k) => k.id), destroyed: y })) }) : null, [g, v] = await Promise.all([
    Promise.all(f.map(async (k) => Jr(await s.publishAll(k, 6e3).catch(() => []), s.relayUrls.length))),
    h ? s.publishAll(h, 6e3).then((k) => Jr(k, s.relayUrls.length)).catch(() => !1) : Promise.resolve(!1)
  ]), m = await je(n, async () => {
    const k = await Se(r, n), O = new Map(d.flatMap((N, I) => g[I] ? [[N.event, f[I].id]] : []));
    for (const N of k.tokens) O.has(N.event) && (N.event = O.get(N.event));
    return await dt(r, n, k), k;
  }), E = g.every(Boolean);
  if (h && v && !E) {
    const k = n.signEvent({ kind: 5, created_at: Math.floor(a), tags: [["e", h.id], ["k", String(Mr)]], content: "" });
    await s.publishAll(k, 6e3).catch(() => []);
  }
  if (y.length && E) {
    const k = n.signEvent({ kind: 5, created_at: Math.floor(a), tags: [...y.map((O) => ["e", O]), ["k", String(xt)]], content: "" });
    await s.publishAll(k, 6e3).catch(() => []);
  }
  const S = await Dv(e, a);
  return yt(S ? { ...m, wallet: S.wallet, ...S.walletAt ? { walletAt: S.walletAt } : {}, walletUnsent: !!S.walletUnsent } : m, !1, n.getPublicKey());
}
async function $v(e, t) {
  const { signer: o, store: n } = e, r = t, s = ut(r?.mint);
  if (!s || typeof r?.keysetId != "string" || !/^[0-9a-f]{16}$|^[0-9a-f]{66}$/u.test(r.keysetId) || r.outcome !== "passed" && r.outcome !== "failed") throw new Error("That is not a trial of a mint.");
  const a = r.keysetId, i = r.outcome, c = await wo(e), l = await Fn(e), { wallet: d, at: y } = await je(o, async () => {
    const f = await Se(n, o);
    if (!f.wallet || !f.wallet.mints.includes(s)) throw new Error("That mint is not in this wallet.");
    const p = go(e.now ?? Date.now() / 1e3, f.walletAt), h = qn({ ...f.wallet, trials: yy(f.wallet.trials, { mint: s, keysetId: a, outcome: i, at: p }) }, [], c, l);
    return await dt(n, o, { ...f, wallet: h, walletAt: p, walletUnsent: !0 }), { wallet: h, at: p };
  });
  return await po(e, d, y) ? yt(await ad(e, y), !1, o.getPublicKey()) : yt(await je(o, () => Se(n, o)), !1, o.getPublicKey());
}
const mc = "bitlogin:ecash-begun:v1:", Bv = 60, Fv = 300, qv = 120;
function bc(e) {
  const t = e;
  if (!t || typeof t != "object" || typeof t.id != "string" || !/^[0-9a-f-]{8,64}$/u.test(t.id)) return null;
  const o = ut(t.mint);
  return !o || typeof t.at != "number" || !Number.isFinite(t.at) || !Array.isArray(t.outputs) || t.outputs.length < 1 || t.outputs.length > qv || t.quote !== void 0 && (typeof t.quote != "string" || !t.quote || t.quote.length > 200) ? null : { id: t.id, mint: o, at: t.at, outputs: t.outputs, ...t.quote ? { quote: t.quote } : {} };
}
async function Gv(e, t) {
  const { signer: o, store: n } = e, r = o.getPublicKey(), s = t ?? {};
  Wa(o, s.of);
  const a = async () => {
    const c = await n.get(mc + r);
    let l = [];
    try {
      const y = c ? JSON.parse(c) : [];
      Array.isArray(y) && (l = y.filter((f) => typeof f?.id == "string" && typeof f.sealed == "string"));
    } catch {
      l = [];
    }
    const d = new Set(Array.isArray(s.done) ? s.done : []);
    d.size && (l = l.filter((y) => !d.has(y.id)));
    for (const y of Array.isArray(s.looked) ? s.looked : []) {
      const f = l.find((p) => p.id === y?.id);
      f && (f.asked ??= e.now ?? Date.now() / 1e3, y.empty === !0 ? f.empty = !0 : delete f.empty);
    }
    if (s.add !== void 0) {
      const y = bc(s.add);
      if (!y) throw new Error("That is not something this wallet can write down.");
      for (; l.length >= Bv; ) {
        const f = l.findIndex((p) => p.empty === !0);
        if (f < 0) break;
        l.splice(f, 1);
      }
      if (l.length >= Fv) throw new Error("Too many payments are still being looked into.");
      l.push({ id: y.id, sealed: o.nip44Encrypt(r, JSON.stringify(y)) });
    }
    return (s.add !== void 0 || d.size || s.looked !== void 0) && await n.set(mc + r, JSON.stringify(l)), l.flatMap(({ sealed: y, asked: f }) => {
      try {
        const p = bc(JSON.parse(o.nip44Decrypt(r, y)));
        return p ? [{ ...p, ...typeof f == "number" ? { asked: f } : {}, of: r }] : [];
      } catch {
        return [];
      }
    });
  }, i = St();
  return i ? i(`bitlogin:ecash-begun:${r}`, a) : a();
}
const kc = "bitlogin:ecash-funding:v1:", Vv = 200;
function Ec(e) {
  const t = e;
  if (!t || typeof t != "object") return null;
  const o = ut(t.mint);
  if (!o || typeof t.quote != "string" || !t.quote || t.quote.length > 200 || typeof t.amount != "number" || !Number.isSafeInteger(t.amount) || t.amount <= 0 || typeof t.invoice != "string" || t.invoice.length > 4e3 || typeof t.at != "number" || !Number.isFinite(t.at)) return null;
  const n = typeof t.expiresAt == "number" && Number.isFinite(t.expiresAt) && t.expiresAt > 0 ? t.expiresAt : void 0;
  return { mint: o, quote: t.quote, amount: t.amount, invoice: t.invoice, at: t.at, ...n ? { expiresAt: n } : {} };
}
async function Wv(e, t) {
  const { signer: o, store: n } = e, r = o.getPublicKey(), s = t ?? {};
  Wa(o, s.of);
  const a = async () => {
    const c = await n.get(kc + r);
    let l = [];
    try {
      const f = c ? JSON.parse(c) : [];
      Array.isArray(f) && (l = f.filter((p) => typeof p?.sealed == "string"));
    } catch {
      l = [];
    }
    let d = l.map((f) => {
      let p = null;
      try {
        p = Ec(JSON.parse(o.nip44Decrypt(r, f.sealed)));
      } catch {
      }
      return { one: f, open: p };
    });
    const y = new Set(Array.isArray(s.done) ? s.done : []);
    d = d.filter(({ open: f }) => !f || !y.has(f.quote));
    for (const f of Array.isArray(s.asked) ? s.asked : []) {
      const p = d.find(({ open: h }) => h && h.quote === f?.quote);
      p && (f.answered === !0 ? delete p.one.silent : p.one.silent ??= e.now ?? Date.now() / 1e3);
    }
    if (s.add !== void 0) {
      const f = Ec(s.add);
      if (!f) throw new Error("That is not an invoice this wallet can write down.");
      if (d.length >= Vv) throw new Error("Too many invoices are still open.");
      d.push({ one: { sealed: o.nip44Encrypt(r, JSON.stringify(f)) }, open: f });
    }
    return (s.add !== void 0 || y.size || s.asked !== void 0) && await n.set(kc + r, JSON.stringify(d.map(({ one: f }) => f))), d.flatMap(({ one: f, open: p }) => p ? [{ ...p, ...typeof f.silent == "number" ? { silent: f.silent } : {}, of: r }] : []);
  }, i = St();
  return i ? i(`bitlogin:ecash-funding:${r}`, a) : a();
}
const Jv = { enough: 2, graceMs: 700 };
function jv(e, t, o = Jv) {
  const n = e.map((s) => t(s)), r = (s, a) => new Promise((i) => {
    const c = [];
    let l = n.length, d = 0, y = null, f = !1;
    const p = () => {
      f || (f = !0, y && clearTimeout(y), i(c));
    };
    if (l === 0) return p();
    for (const h of n)
      s(h).then((g) => {
        f || (c.push(g), a(g) && d++);
      }).catch(() => {
      }).finally(() => {
        if (l--, l === 0) return p();
        d >= Math.min(o.enough, n.length) && !y && (y = setTimeout(p, o.graceMs));
      });
  });
  return {
    relayUrls: [...e],
    async queryQuorum(s, a) {
      const i = await r((c) => c.queryQuorum(s, a), (c) => c.respondedCount > 0);
      return { outcomes: i.flatMap((c) => c.outcomes), respondedCount: i.reduce((c, l) => c + l.respondedCount, 0) };
    },
    async publishAll(s, a) {
      return (await r((i) => i.publishAll(s, a), (i) => i.some((c) => c.result.ok))).flat();
    },
    closeAll() {
      for (const s of n) s.closeAll();
    }
  };
}
const Ts = 30078, Ns = "bitlogin-drive:", kn = 10063, Hv = 24242, Yv = 900, Qv = (e, t, o) => Math.max(Math.floor(e), o.held + 1, ...[Math.floor(t), o.tried + 1].filter((n) => n <= e + Yv)), Sc = (e) => typeof e == "number" && Number.isSafeInteger(e) && e > 0 ? e : 0, Ft = (e) => ({ held: Sc(e?.held), tried: Sc(e?.tried) }), Rn = "bitlogin:drive:v1:", zv = { autoPaySats: 0, at: 0, saved: !0, dates: { held: 0, tried: 0 } }, Ja = (e) => {
  const t = e?.autoPaySats;
  return { autoPaySats: typeof t == "number" && Number.isSafeInteger(t) && t >= 0 && t <= 1e5 ? t : 0 };
};
async function ja(e, t) {
  const o = t.getPublicKey(), n = { folders: /* @__PURE__ */ new Map(), removed: /* @__PURE__ */ new Map(), settings: { ...zv, dates: Ft(null) } }, r = async (i) => {
    try {
      const c = await e.get(i);
      return c ? JSON.parse(t.nip44Decrypt(o, c)) : null;
    } catch {
      return null;
    }
  }, s = await r(Rn + o);
  if (!s) return n;
  for (const i of Array.isArray(s.folders) ? s.folders.slice(0, Qs.folders + 1) : []) {
    if (typeof i != "string") continue;
    const c = await r(`${Rn}${o}:${i}`), l = Ys(c?.folder);
    l && n.folders.set(l.id, { folder: l, saved: c?.saved === !0, dates: Ft(c?.dates) });
  }
  for (const i of Array.isArray(s.removed) ? s.removed : [])
    Array.isArray(i) && typeof i[0] == "string" && typeof i[1] == "number" && n.removed.set(i[0], { at: i[1], dates: Ft(i[2]) });
  const a = s.settings;
  return n.settings = { ...Ja(a), at: typeof a?.at == "number" ? a.at : 0, saved: a?.saved !== !1, dates: Ft(a?.dates) }, n;
}
async function Ha(e, t, o, n, r = []) {
  const s = t.getPublicKey(), a = (i) => t.nip44Encrypt(s, JSON.stringify(i));
  for (const i of n) {
    const c = o.folders.get(i);
    c && await e.set(`${Rn}${s}:${i}`, a(c));
  }
  for (const i of r) await e.delete(`${Rn}${s}:${i}`).catch(() => {
  });
  await e.set(Rn + s, a({ folders: [...o.folders.keys()], removed: [...o.removed].map(([i, { at: c, dates: l }]) => [i, c, l]), settings: o.settings }));
}
const Xv = (e, t) => Z(e) >= Math.min(2, t);
function Zv(e, t, o, n) {
  const r = e.getPublicKey();
  return e.signEvent({ kind: Ts, created_at: Math.floor(n), tags: [["d", Ns + t]], content: e.nip44Encrypt(r, JSON.stringify(o)) });
}
const jr = (e, t) => ({
  folders: [...e.folders.values()].map((o) => o.folder),
  settings: { autoPaySats: e.settings.autoPaySats },
  offline: t,
  unsaved: [...e.folders.values()].some((o) => !o.saved) || e.removed.size > 0 || !e.settings.saved
});
async function cd(e, t) {
  const { signer: o, store: n, relays: r } = e, s = e.now ?? Date.now() / 1e3, a = [], i = async (l, d, y, f) => {
    const p = Qv(s, y, f), h = await r.publishAll(Zv(o, l, d, p), 6e3).catch(() => []);
    return f[Z(h) > 0 ? "held" : "tried"] = p, Xv(h, r.relayUrls.length);
  };
  for (const [l, d] of t.folders)
    d.saved || (a.push(l), d.saved = await i(l, { v: 1, folder: d.folder }, d.folder.at, d.dates));
  for (const [l, d] of [...t.removed])
    await i(l, { v: 1, deleted: !0, at: d.at }, d.at, d.dates) && t.removed.delete(l);
  const { settings: c } = t;
  c.saved || (c.saved = await i("settings", { v: 1, settings: { autoPaySats: c.autoPaySats }, at: c.at }, c.at, c.dates)), await Ha(n, o, t, a);
}
async function em(e) {
  return jr(await ja(e.store, e.signer), !0);
}
async function tm(e) {
  const { signer: t, store: o, relays: n } = e, r = t.getPublicKey(), s = await ja(o, t), a = await n.queryQuorum({ kinds: [Ts], authors: [r], limit: 500 }, 6e3).catch(() => null);
  if (!a || a.respondedCount === 0) return jr(s, !0);
  const i = (y, f) => (y.held = Math.max(y.held, f.created_at), y), c = /* @__PURE__ */ new Map();
  for (const y of a.outcomes.flatMap((f) => f.events)) {
    if (y.kind !== Ts || y.pubkey !== r || !C(y)) continue;
    const f = y.tags.find((h) => h[0] === "d")?.[1];
    if (typeof f != "string" || !f.startsWith(Ns)) continue;
    const p = f.slice(Ns.length);
    (!c.has(p) || c.get(p).created_at < y.created_at) && c.set(p, y);
  }
  const l = [], d = [];
  for (const [y, f] of c) {
    let p;
    try {
      p = JSON.parse(t.nip44Decrypt(r, f.content));
    } catch {
      continue;
    }
    if (y === "settings") {
      const m = typeof p.at == "number" ? p.at : f.created_at, E = i(s.settings.dates, f);
      (s.settings.saved || m > s.settings.at) && (s.settings = { ...Ja(p.settings), at: m, saved: !0, dates: E });
      continue;
    }
    const h = s.folders.get(y);
    if (h && h.dates.held < f.created_at && (i(h.dates, f), l.push(y)), p.deleted === !0) {
      const m = typeof p.at == "number" ? p.at : f.created_at;
      h && (h.saved || h.folder.at <= m) && (s.folders.delete(y), d.push(y)), s.removed.delete(y);
      continue;
    }
    const g = Ys(p.folder);
    if (!g || g.id !== y) continue;
    const v = s.removed.get(y);
    if (v && g.at <= v.at) {
      i(v.dates, f);
      continue;
    }
    s.removed.delete(y), !(h && !h.saved && h.folder.at >= g.at) && (h && h.saved && h.folder.at >= g.at || (s.folders.set(y, { folder: g, saved: !0, dates: i(Ft(null), f) }), l.push(y)));
  }
  for (const [y, f] of s.folders) c.has(y) || (f.saved = !1);
  return await Ha(o, t, s, l, d), await cd(e, s), jr(s, !1);
}
async function nm(e, t) {
  const { signer: o, store: n } = e, r = e.now ?? Date.now() / 1e3, s = (t.save ?? []).map(Ys);
  if (s.some((d) => !d)) throw new Error("That is not a folder this drive can keep.");
  const a = await ja(n, o), i = (d) => a.folders.get(d)?.dates ?? a.removed.get(d)?.dates ?? Ft(null), c = [], l = [];
  for (const d of s)
    a.folders.set(d.id, { folder: d, saved: !1, dates: i(d.id) }), a.removed.delete(d.id), c.push(d.id);
  for (const d of t.remove ?? []) {
    if (typeof d != "string" || !/^[0-9a-f]{16}$/u.test(d)) continue;
    const y = a.folders.get(d), f = i(d);
    a.folders.delete(d), a.removed.set(d, { at: Math.max(Math.floor(r), (y?.folder.at ?? 0) + 1), dates: f }), l.push(d);
  }
  if (a.folders.size > Qs.folders + 1) throw new Error("There are too many folders.");
  return t.settings !== void 0 && (a.settings = { ...Ja(t.settings), at: Math.max(Math.floor(r), a.settings.at + 1), saved: !1, dates: a.settings.dates }), await Ha(n, o, a, c, l), await cd(e, a), jr(a, !1);
}
function rm(e, t, o = Date.now() / 1e3) {
  const n = zs(t.server), r = t.verb;
  if (!n || r !== "upload" && r !== "delete" && r !== "get") throw new Error("That is not something a file server is asked.");
  const s = typeof t.sha256 == "string" && /^[0-9a-f]{64}$/u.test(t.sha256) ? t.sha256 : "";
  if (!s) throw new Error("A permission note names the one file it is for.");
  const a = e.signEvent({
    kind: Hv,
    // In the past, as a server requires, by a margin wider than two clocks usually differ.
    created_at: Math.floor(o) - 30,
    tags: [["t", r], ["expiration", String(Math.floor(o) + 300)], ["server", new URL(n).hostname.toLowerCase()], ["x", s]],
    content: r === "upload" ? "Upload a file" : r === "delete" ? "Delete a file" : "Fetch a file"
  }), i = new TextEncoder().encode(JSON.stringify(a));
  let c = "";
  for (const l of i) c += String.fromCharCode(l);
  return btoa(c).replace(/\+/gu, "-").replace(/\//gu, "_").replace(/=+$/u, "");
}
const ld = (e) => [...new Set(e.tags.filter((t) => t[0] === "server").map((t) => zs(t[1])).filter(Boolean))];
function om(e, t, o = 12) {
  const n = /* @__PURE__ */ new Map();
  for (const s of e) s.kind === kn && (!n.has(s.pubkey) || n.get(s.pubkey).created_at < s.created_at) && n.set(s.pubkey, s);
  const r = /* @__PURE__ */ new Map();
  for (const s of n.values()) for (const a of ld(s).filter((i) => i.startsWith("https://")).slice(0, 6)) (r.get(a) ?? r.set(a, /* @__PURE__ */ new Set()).get(a)).add(s.pubkey);
  return [...r].map(([s, a]) => ({ server: s, by: a.size, byFollowed: [...a].filter((i) => t.has(i)).length })).filter((s) => s.by >= 2 || s.byFollowed >= 1).sort((s, a) => a.byFollowed - s.byFollowed || a.by - s.by || s.server.localeCompare(a.server)).slice(0, o);
}
const vo = "bitlogin:signer-guest:v1:", dn = "bitlogin:signer-grant-device-key:v1", en = (e) => btoa(String.fromCharCode(...e)), tn = (e) => Uint8Array.from(atob(e), (t) => t.charCodeAt(0)), nn = (e) => e.buffer.slice(e.byteOffset, e.byteOffset + e.byteLength);
async function mo(e) {
  const t = await ro(e);
  try {
    return ao(t);
  } finally {
    b(t);
  }
}
async function ne(e, t) {
  const o = V(t);
  if (!o || typeof e.getOrCreateDeviceKey != "function") return null;
  try {
    const n = await e.get(vo + o);
    if (!n) return null;
    const r = JSON.parse(n);
    if (r.v !== 1 || typeof r.iv != "string" || typeof r.ciphertext != "string") return null;
    const s = await e.getOrCreateDeviceKey(dn), a = await crypto.subtle.decrypt({ name: "AES-GCM", iv: nn(tn(r.iv)) }, s, nn(tn(r.ciphertext))), i = JSON.parse(new TextDecoder().decode(a));
    return i.family !== o || typeof i.phrase != "string" ? null : { key: await mo(i.phrase), phrase: i.phrase };
  } catch {
    return null;
  }
}
const sm = [["https://*.bitblocks.network", "https://*.bitportal.network"]], am = (e) => sm.find((t) => t.includes(e))?.filter((t) => t !== e) ?? [];
async function im(e, t) {
  const o = V(t);
  if (!o) throw new Error("A guest is made only for a family.");
  const n = await ne(e, o);
  if (n) return n;
  if (typeof e.getOrCreateDeviceKey != "function") throw new Error("No storage here to keep a guest in.");
  for (const l of am(o)) {
    const d = await ne(e, l);
    if (!d) continue;
    try {
      await Sr(e, o, d.phrase);
    } finally {
      b(d.key);
    }
    const y = await ne(e, o);
    if (!y) throw new Error("The guest could not be kept here.");
    return y;
  }
  const r = Pl(Yc()), s = await e.getOrCreateDeviceKey(dn), a = crypto.getRandomValues(new Uint8Array(12)), i = await crypto.subtle.encrypt({ name: "AES-GCM", iv: a }, s, new TextEncoder().encode(JSON.stringify({ family: o, phrase: r })));
  await e.set(vo + o, JSON.stringify({ v: 1, iv: en(a), ciphertext: en(new Uint8Array(i)) }));
  const c = await ne(e, o);
  if (!c) throw new Error("The guest could not be kept here.");
  return c;
}
async function Bo(e, t) {
  const o = V(t);
  o && await e.delete(vo + o);
}
const Hr = "bitlogin:paired-guest:v1", cm = 1200;
async function _c(e, t, o) {
  if (typeof e.getOrCreateDeviceKey != "function") throw new Error("No storage here to keep it in.");
  const n = await mo(t);
  let r;
  try {
    r = _(n);
  } finally {
    b(n);
  }
  const s = await e.getOrCreateDeviceKey(dn), a = crypto.getRandomValues(new Uint8Array(12)), i = await crypto.subtle.encrypt({ name: "AES-GCM", iv: a }, s, new TextEncoder().encode(JSON.stringify({ phrase: t, at: Math.floor(o) })));
  return await e.set(Hr, JSON.stringify({ v: 1, iv: en(a), ciphertext: en(new Uint8Array(i)) })), r;
}
async function lm(e, t) {
  if (typeof e.getOrCreateDeviceKey != "function") return null;
  try {
    const o = await e.get(Hr);
    if (!o) return null;
    const n = JSON.parse(o);
    if (n.v !== 1 || typeof n.iv != "string" || typeof n.ciphertext != "string") return null;
    const r = await e.getOrCreateDeviceKey(dn), s = await crypto.subtle.decrypt({ name: "AES-GCM", iv: nn(tn(n.iv)) }, r, nn(tn(n.ciphertext))), a = JSON.parse(new TextDecoder().decode(s));
    return typeof a.phrase != "string" || typeof a.at != "number" || t - a.at > cm || t < a.at - 60 ? (await e.delete(Hr), null) : a.phrase;
  } catch {
    return null;
  }
}
async function um(e) {
  await e.delete(Hr);
}
const Cs = "bitlogin:carry-key:v1", Pc = "bitlogin:carry-sealed:v1", ud = 600, dm = 60;
async function bo(e, t) {
  const o = await e.getOrCreateDeviceKey(dn), n = crypto.getRandomValues(new Uint8Array(12)), r = await crypto.subtle.encrypt({ name: "AES-GCM", iv: n }, o, new TextEncoder().encode(JSON.stringify(t)));
  return JSON.stringify({ v: 1, iv: en(n), ciphertext: en(new Uint8Array(r)) });
}
async function dd(e, t) {
  if (!t || typeof e.getOrCreateDeviceKey != "function") return null;
  const o = JSON.parse(t);
  if (o.v !== 1 || typeof o.iv != "string" || typeof o.ciphertext != "string") return null;
  const n = await e.getOrCreateDeviceKey(dn), r = await crypto.subtle.decrypt({ name: "AES-GCM", iv: nn(tn(o.iv)) }, n, nn(tn(o.ciphertext)));
  return JSON.parse(new TextDecoder().decode(r));
}
async function or(e, t) {
  if (typeof e.getOrCreateDeviceKey != "function") throw new Error("No storage here to keep a guest in.");
  const o = crypto.getRandomValues(new Uint8Array(32));
  try {
    const n = Array.from(o, (s) => s.toString(16).padStart(2, "0")).join(""), r = _(o);
    return await e.set(Cs, await bo(e, { key: n, at: Math.floor(t) })), r;
  } finally {
    b(o);
  }
}
async function sr(e, t) {
  try {
    const o = await dd(e, await e.get(Cs));
    return !o || typeof o.key != "string" || !/^[0-9a-f]{64}$/u.test(o.key) || typeof o.at != "number" || t - o.at > ud || t < o.at - 60 ? null : Uint8Array.from(o.key.match(/.{2}/gu), (n) => Number.parseInt(n, 16));
  } catch {
    return null;
  } finally {
    await e.delete(Cs).catch(() => {
    });
  }
}
async function ym(e, t) {
  const o = Number(await e.get(Pc).catch(() => {
  }));
  return Number.isFinite(o) && t - o < dm && t >= o ? !1 : (await e.set(Pc, String(Math.floor(t))), !0);
}
async function Sr(e, t, o) {
  const n = V(t);
  if (!n || typeof e.getOrCreateDeviceKey != "function") throw new Error("A guest is kept only for a family.");
  if (await ne(e, n)) throw new Error("A guest is kept here already.");
  if (typeof o != "string" || !Vn(o)) throw new Error("That isn't a guest's phrase.");
  const r = await mo(o);
  let s;
  try {
    s = _(r);
  } finally {
    b(r);
  }
  await e.set(vo + n, await bo(e, { family: n, phrase: o }));
  const a = await ne(e, n);
  if (!a || _(a.key) !== s) throw new Error("The guest could not be kept here.");
  return b(a.key), s;
}
const fm = "bitlogin:signer-guest-apart:v1:";
async function hm(e, t, o) {
  const n = V(t);
  if (!n || typeof e.getOrCreateDeviceKey != "function") throw new Error("A guest is kept only for a family.");
  if (typeof o != "string" || !Vn(o)) throw new Error("That isn't a guest's phrase.");
  const r = await mo(o);
  let s;
  try {
    s = _(r);
  } finally {
    b(r);
  }
  return await e.set(`${fm}${n}:${s}`, await bo(e, { family: n, phrase: o })), s;
}
const Ms = "bitlogin:window-guest-key:v1";
async function wm(e, t) {
  if (typeof e.getOrCreateDeviceKey != "function") throw new Error("No storage here to keep a guest in.");
  const o = crypto.getRandomValues(new Uint8Array(32));
  try {
    const n = Array.from(o, (s) => s.toString(16).padStart(2, "0")).join(""), r = _(o);
    return await e.set(Ms, await bo(e, { key: n, at: Math.floor(t) })), r;
  } finally {
    b(o);
  }
}
async function pm(e, t) {
  try {
    const o = await dd(e, await e.get(Ms));
    return !o || typeof o.key != "string" || !/^[0-9a-f]{64}$/u.test(o.key) || typeof o.at != "number" || t - o.at > ud || t < o.at - 60 ? null : Uint8Array.from(o.key.match(/.{2}/gu), (n) => Number.parseInt(n, 16));
  } catch {
    return null;
  } finally {
    await e.delete(Ms).catch(() => {
    });
  }
}
async function yd(e, t, o) {
  const n = Hf(e);
  if (!n || !/^[0-9a-f]{32}$/u.test(t) || !/^[0-9a-f]{64}$/u.test(o)) return "";
  const r = new Uint8Array(await crypto.subtle.digest("SHA-256", new Uint8Array([...Cn(t), ...Cn(o)])));
  return Array.from(await Af(n, r, Yf), (s) => s.toString(16).padStart(2, "0")).join("");
}
const z = () => Math.floor(Date.now() / 1e3), fd = 2e3, Ac = 9e4, gm = 3e4, vm = 6e4, mm = 1500;
async function En(e, t, o, n = fd, r = vm) {
  const s = /* @__PURE__ */ new Set(), a = [], i = [];
  let c = !1;
  const l = /* @__PURE__ */ new Map(), d = (h) => {
    const g = Math.min((l.get(h)?.wait ?? n) * 2, r);
    l.set(h, { at: Date.now() + g, wait: g });
  }, y = setInterval(() => {
    const h = Date.now();
    for (const g of a) {
      const v = l.get(g);
      v && h < v.at || g.connect().then(
        () => l.delete(g),
        () => d(g)
      );
    }
  }, n), f = e.map(async (h) => {
    const g = new an(h);
    a.push(g);
    try {
      const v = await g.subscribeLive(t, (m) => {
        s.has(m.id) || (s.add(m.id), o(m));
      });
      if (c) return void v.close();
      i.push(v);
    } catch {
      d(g);
    }
  });
  return await new Promise((h) => {
    let g = null;
    const v = () => {
      g && clearTimeout(g), h();
    };
    Promise.all(f).then(v);
    for (const m of f)
      m.then(() => {
        i.length && !g && (g = setTimeout(v, mm));
      });
  }), Object.assign(() => {
    c = !0, clearInterval(y);
    for (const h of i) h.close();
    for (const h of a) h.close();
  }, { reached: i.length });
}
const _r = (e) => {
  const t = Number(e.tags.find((o) => o[0] === "expiration")?.[1]);
  return !Number.isSafeInteger(t) || t <= z();
}, bm = 9e4;
async function Kc(e) {
  if (e.qr && e.create) throw new Error("An account is made from a typed code only.");
  const t = se(), o = _(t), n = new B(t.slice()), r = e.qr ? "" : os(e.code) || Vf(), s = Wf(), a = e.qr ? "" : await yd(r, s, o), i = e.qr ? "" : yl(r, s, o), c = e.qr ? await ll(e.qr.secret) : "", l = z() + Math.min(e.ttlSec ?? (e.qr ? ss : as), e.qr ? ss : as), d = new F([...e.relayUrls]);
  let y = "waiting", f, p, h, g, v = null, m = () => {
  }, E = null, S = null, k = !1, O = null;
  const N = () => {
    k || (k = !0, O && clearTimeout(O), d.closeAll(), n.destroy?.(), b(t));
  }, I = (M) => {
    y === "paired" || y === "ended" || y === "expired" || (y = M, E && clearInterval(E), S && clearTimeout(S), m(), M === "paired" && (e.to || e.account) && v ? O = setTimeout(N, bm) : N());
  }, x = () => {
    if (y !== "waiting" && y !== "found") return;
    if (e.qr) {
      if (y !== "waiting") return;
      const U = n.nip44Encrypt(
        e.qr.phoneKey,
        JSON.stringify({ s: e.qr.secret, site: e.site, device: e.device, ...e.to ? { to: e.to } : {}, ...e.wants && e.to ? { wants: e.wants } : {}, ...e.account ? { account: e.account.key, page: e.account.page } : {} })
      );
      d.publishAll(n.signEvent({ kind: xe, created_at: z(), tags: [[fl, c], ["expiration", String(l)]], content: U }), 4e3).catch(() => []);
      return;
    }
    const M = n.signEvent({
      kind: xe,
      created_at: z(),
      tags: [[Qf, a], ["nswp:origin", e.site], ["expiration", String(l)]],
      content: JSON.stringify({ device: e.device, salt: s, hint: i, ...e.to ? { to: e.to } : {}, ...e.create ? { create: !0 } : {}, ...e.wants && e.to ? { wants: e.wants } : {}, ...e.account && !e.create ? { account: e.account.key, page: e.account.page } : {} })
    });
    d.publishAll(M, 4e3).catch(() => []);
  };
  let q = !1;
  return m = await En(e.relayUrls, { kinds: [xe], "#p": [o], since: z() - 10 }, (M) => {
    if (y !== "waiting" && y !== "found" && y !== "picked" || _r(M) || e.qr && M.pubkey !== e.qr.phoneKey) return;
    let U = null, oe = null;
    try {
      const Ae = JSON.parse(M.content);
      typeof Ae.senderPublicKey == "string" && typeof Ae.payload == "string" && (U = { senderPublicKey: Ae.senderPublicKey, payload: Ae.payload });
      const ye = Ae.account;
      e.account && ye && typeof ye == "object" && typeof ye.senderPublicKey == "string" && typeof ye.payload == "string" && (oe = { senderPublicKey: ye.senderPublicKey, payload: ye.payload });
    } catch {
      U = null;
    }
    if (!U && oe && !e.to) {
      if (y !== "found" || M.pubkey !== v) return;
      g = oe, I("paired");
      return;
    }
    if (U) {
      if (y !== (e.create ? "picked" : "found") || M.pubkey !== v) return;
      if (e.to) {
        h = U, oe && (g = oe), I("paired");
        return;
      }
      try {
        p = Nu(U, t);
      } catch {
        return;
      }
      I("paired");
      return;
    }
    let W;
    try {
      W = JSON.parse(n.nip44Decrypt(M.pubkey, M.content));
    } catch {
      return;
    }
    const Pe = e.qr;
    if (Pe && y === "waiting" && !q && typeof W.n == "string" && /^[0-9a-f]{32}$/u.test(W.n)) {
      q = !0, ul(Pe.secret, Pe.phoneKey, o, e.to ?? e.account?.key ?? "", W.n).then((Ae) => {
        y === "waiting" && (v = Pe.phoneKey, f = Ae, y = "found");
      });
      return;
    }
    if (Pe && W.end === !0 && y === "waiting") return I("ended");
    if (!Pe && y === "waiting" && Number.isSafeInteger(W.found) && W.found >= 10 && W.found <= 99) {
      if (os(W.code) !== r) return;
      v = M.pubkey, f = e.create ? dl() : W.found, y = "found";
      return;
    }
    if (e.create && y === "found" && M.pubkey === v && W.pick !== void 0) {
      if (W.pick !== f) return I("ended");
      y = "picked", S && clearTimeout(S), S = setTimeout(() => I("expired"), zf * 1e3);
      return;
    }
    W.end === !0 && M.pubkey === v && I("ended");
  }), x(), E = setInterval(x, e.republishMs ?? 2e3), S = setTimeout(() => I("expired"), Math.max(0, l - z()) * 1e3), {
    code: r,
    expires: l,
    state: () => ({ status: y, ...f !== void 0 ? { number: f } : {}, ...p ? { opened: p } : {}, ...h ? { sealed: h } : {}, ...g ? { account: g } : {}, ...y === "picked" && v ? { phone: v } : {} }),
    async send(M) {
      if (y !== "picked" || !v) throw new Error("No phone typed this headset's number.");
      const U = n.signEvent({ kind: xe, created_at: z(), tags: [["p", v], ["expiration", String(z() + is)]], content: M });
      await d.publishAll(U, 6e3);
    },
    cancel: () => {
      I("ended"), N();
    },
    async tell(M) {
      if (!(y !== "paired" || k || !v))
        try {
          const U = n.nip44Encrypt(v, JSON.stringify({ signedIn: M }));
          await d.publishAll(n.signEvent({ kind: xe, created_at: z(), tags: [["p", v], ["expiration", String(z() + is)]], content: U }), 6e3);
        } finally {
          N();
        }
    }
  };
}
function Rc(e) {
  const t = new B(se()), o = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = async (d) => {
    if (n.has(d.id)) return;
    let y = () => {
    };
    const f = { said: null, heard: new Promise((p) => y = p), close: () => {
    }, hear: () => y() };
    n.set(d.id, f), f.close = await En(e.relayUrls, { kinds: [xe], "#p": [t.getPublicKey()], since: z() - 10 }, (p) => {
      if (!(p.pubkey !== d.key || _r(p)))
        try {
          const h = JSON.parse(t.nip44Decrypt(d.key, p.content));
          if (typeof h.signedIn != "boolean") return;
          f.said = h.signedIn, f.hear();
        } catch {
        }
    });
  };
  let s = null;
  const a = () => {
    s && (s.close(), s.settle && clearTimeout(s.settle));
  };
  let i = null;
  const c = () => {
    i?.(), i = null;
  }, l = async (d, y, f = 0) => {
    c();
    const p = new F([...e.relayUrls]), h = () => p.publishAll(t.signEvent({ kind: xe, created_at: z(), tags: [["p", d.key], ["e", d.id], ["expiration", String(z() + is)]], content: y }), 6e3);
    try {
      await h();
    } catch (m) {
      throw p.closeAll(), m;
    }
    if (f <= 0) return p.closeAll();
    const g = setInterval(() => void h().catch(() => []), fd), v = setTimeout(c, f);
    i = () => {
      clearInterval(g), clearTimeout(v), p.closeAll();
    };
  };
  return {
    async find(d, { waitMs: y = 6e3, settleMs: f = 2e3 } = {}) {
      const p = os(d);
      if (!p) return [];
      const h = /* @__PURE__ */ new Map();
      await new Promise((v) => {
        let m = null, E = () => {
        };
        const S = () => {
          E(), v();
        }, k = setTimeout(S, y);
        En(e.relayUrls, { kinds: [xe], since: z() - as }, (O) => {
          const N = Xf(O, z());
          if (!N || N.hint !== yl(p, N.salt, N.key)) return;
          const I = h.get(N.key);
          (!I || I.at <= N.at) && h.set(N.key, N), m || (m = setTimeout(() => {
            clearTimeout(k), S();
          }, f));
        }).then((O) => E = O);
      });
      const g = [];
      for (const v of [...h.values()].sort((m, E) => E.at - m.at).slice(0, Gf))
        await yd(p, v.salt, v.key) === v.hash && (o.set(v.key, p), g.push(v));
      return g;
    },
    async found(d) {
      if (d.qr) {
        if (!s || !s.heard.has(d.id)) throw new Error("That device didn't answer this phone's code.");
        const p = Array.from(crypto.getRandomValues(new Uint8Array(16)), (g) => g.toString(16).padStart(2, "0")).join(""), h = await ul(s.secret, t.getPublicKey(), d.key, d.to ?? d.account ?? "", p);
        return await l(d, t.nip44Encrypt(d.key, JSON.stringify({ n: p })), Ac), h;
      }
      const y = o.get(d.key);
      if (!y) throw new Error("That headset wasn't found by its code here.");
      const f = dl();
      return await l(d, t.nip44Encrypt(d.key, JSON.stringify({ found: f, code: y })), Ac), f;
    },
    async end(d) {
      await l(d, t.nip44Encrypt(d.key, JSON.stringify({ end: !0 })));
    },
    async answer(d, y, f) {
      await r(d).catch(() => {
      }), await l(d, JSON.stringify({ ...y ?? {}, ...f ? { account: f } : {} }), gm);
    },
    async outcome(d, { waitMs: y = 45e3 } = {}) {
      const f = n.get(d.id);
      return f ? (await Promise.race([f.heard, new Promise((p) => setTimeout(p, y))]), f.close(), n.delete(d.id), f.said !== null && c(), f.said) : null;
    },
    stop: () => {
      c(), a();
    },
    async qrShow(d) {
      a();
      const y = Ff(), f = await ll(y), p = z() + ss, h = { secret: y, expires: p, heard: /* @__PURE__ */ new Map(), settled: !1, close: () => {
      }, settle: null };
      s = h;
      const g = await En(e.relayUrls, { kinds: [xe], since: z() - 10 }, (v) => {
        if (s !== h || h.settled || _r(v) || v.tags.find((S) => S[0] === fl)?.[1] !== f) return;
        let m;
        try {
          m = t.nip44Decrypt(v.pubkey, v.content);
        } catch {
          return;
        }
        const E = Jf(v, m, y, z());
        E && (h.heard.set(E.id, E), h.settle ??= setTimeout(() => {
          h.settled = !0, h.close();
        }, jf));
      });
      return s !== h ? g() : h.close = g, g.reached === 0 ? (s === h && (a(), s = null), { unreachable: !0 }) : { text: qf(d, t.getPublicKey(), y), expires: p };
    },
    qrPoll() {
      if (!s) return { status: "expired" };
      const d = /* @__PURE__ */ new Map();
      for (const y of s.heard.values()) d.set(y.key, y);
      return s.settled ? d.size === 1 ? { status: "found", offers: [...d.values()] } : { status: "two", offers: [...d.values()] } : z() >= s.expires ? (a(), { status: "expired" }) : { status: "waiting" };
    },
    async pick(d, y, { waitMs: f = 25e3 } = {}) {
      const p = t.getPublicKey();
      return new Promise((h) => {
        let g = () => {
        }, v = !1;
        const m = (S) => {
          v || (v = !0, clearTimeout(E), g(), h(S));
        }, E = setTimeout(() => m(null), f);
        En(e.relayUrls, { kinds: [xe], "#p": [p], since: z() - 10 }, (S) => {
          if (!(S.pubkey !== d.key || _r(S)))
            try {
              const k = JSON.parse(S.content).phrase;
              if (!k || typeof k.senderPublicKey != "string" || typeof k.payload != "string") return;
              const O = JSON.parse(t.nip44Decrypt(k.senderPublicKey, k.payload));
              typeof O.phrase == "string" && m(O.phrase);
            } catch {
            }
        }).then((S) => {
          if (g = S, v) return S();
          l(d, t.nip44Encrypt(d.key, JSON.stringify({ pick: y }))).catch(() => m(null));
        });
      });
    }
  };
}
const Oc = (e) => e.then(
  () => {
  },
  () => {
  }
);
class km {
  alone = Promise.resolve();
  lanes = /* @__PURE__ */ new Map();
  run(t, o) {
    if (t === null) {
      const a = Promise.all([this.alone, ...this.lanes.values()]).then(o, o);
      return this.alone = Oc(a), this.lanes.clear(), a;
    }
    const r = Promise.all([this.alone, this.lanes.get(t) ?? Promise.resolve()]).then(o, o);
    return this.lanes.set(t, Oc(r)), r;
  }
}
function hd(e) {
  if (!e) return {};
  if (e.content.length > wl.contentChars) throw Error("Profile too large.");
  const t = JSON.parse(e.content);
  if (!t || typeof t != "object" || Array.isArray(t)) throw Error("Cannot read this profile.");
  return t;
}
function wd(e, t) {
  const o = hd(t), n = (r) => {
    const s = o[r];
    if (s === void 0) return "";
    if (typeof s != "string") throw Error("Unexpected profile field.");
    return s;
  };
  return { pubkey: e, revision: t?.id ?? "", fields: {
    name: n("name"),
    display_name: n("display_name"),
    about: n("about")
  } };
}
function Em(e, t, o, n) {
  if (o.pubkey !== e || o.revision !== (t?.id ?? "") || t && t.created_at >= n)
    throw Error("Your profile changed. Reload it before editing.");
  const r = hd(t), s = wd(e, t).fields;
  let a = !1;
  for (const c of ["name", "display_name", "about"]) {
    const l = o.fields[c];
    if (l !== s[c]) {
      if (typeof l != "string" || l !== (c === "about" ? mh(l) : Cr(l)))
        throw Error("Use a single line without hidden characters or extra spaces.");
      l ? r[c] = l : delete r[c], a = !0;
    }
  }
  if (!a || !Cr(r.name)) throw Error("Enter a public name and change at least one field.");
  const i = JSON.stringify(r);
  if (i.length > wl.contentChars) throw Error("Profile too large.");
  return { kind: 0, created_at: n, content: i, tags: t?.tags ?? [] };
}
const Sm = 3 * 6e4;
class _m {
  constructor(t, o = Date.now, n = (r, s) => new an(r, { connectTimeoutMs: s })) {
    this.connectTimeoutMs = t, this.now = o, this.open = n;
  }
  connections = /* @__PURE__ */ new Map();
  failedAt = /* @__PURE__ */ new Map();
  /** The kept connection to a relay, opened the first time it is wanted. */
  connectionFor = (t) => {
    let o = this.connections.get(t);
    return o || (o = this.open(t, this.connectTimeoutMs), this.connections.set(t, o)), o;
  };
  /** Whether this relay failed within the memory's time. */
  notWaitedFor = (t) => {
    const o = this.failedAt.get(t);
    return o === void 0 ? !1 : this.now() - o < Sm ? !0 : (this.failedAt.delete(t), !1);
  };
  /**
   * What a relay did when it was tried. A failure is remembered, and its connection dropped, so the next try after the
   * memory's time starts afresh. An answer clears what was remembered.
   */
  heard = (t, o) => {
    if (o) {
      this.failedAt.delete(t);
      return;
    }
    this.failedAt.set(t, this.now()), this.connections.get(t)?.close(), this.connections.delete(t);
  };
  /** The session is gone: every connection is closed, and nothing is remembered. */
  closeAll() {
    for (const t of this.connections.values()) t.close();
    this.connections.clear(), this.failedAt.clear();
  }
}
function Pm(e, t) {
  const o = t instanceof Error ? t : new Error(String(t)), n = o.code;
  return { id: e, ok: !1, error: o.message, errorName: o.name, ...typeof n == "string" && /^[a-z0-9-]{1,40}$/u.test(n) ? { errorCode: n } : {} };
}
const Am = {
  ecashLoad: "ecash",
  ecashSetMints: "ecash",
  ecashRoll: "ecash",
  ecashKeepTrial: "ecash",
  // Written before a mint is asked, in this browser alone: never behind a read of relays.
  ecashBegun: "ecashBegun",
  ecashFunding: "ecashBegun",
  // The seed's outputs and this browser's lanes (docs/ecash-seed-counter.md): no relay, no wait behind a wallet read.
  ecashLaneGet: "seed",
  ecashDraw: "seed",
  ecashReserve: "seed",
  ecashForward: "seed",
  ecashBlinded: "seed",
  ecashUnblind: "seed",
  ecashTrialOutput: "seed",
  ecashRepin: "seed",
  driveLoad: "drive",
  driveSave: "drive",
  blossomServers: "drive",
  blossomSetServers: "drive",
  blossomAuth: "drive",
  receiptsLoad: "receipts",
  receiptsKeep: "receipts",
  paySettingsLoad: "paySettings",
  paySettingsSave: "paySettings",
  // Signing and the key's own sums (2026-12-08): a line of their own, so a world's sign request doesn't wait behind
  // a wallet, drive or receipts read of relays. They still wait for signing in and out, the lock and switching
  // accounts, which run alone, so nothing is signed with a key that is being put away.
  getPublicKey: "sign",
  signEvent: "sign",
  nip44Encrypt: "sign",
  nip44Decrypt: "sign",
  nip04Encrypt: "sign",
  nip04Decrypt: "sign",
  // Taken just before a signature, from this browser alone (keptCounts.ts).
  signerCount: "sign"
}, Km = /* @__PURE__ */ new Set(["loadProfile", "profileContent", "ecashMints"]);
function Rm(e) {
  return e.startsWith("nip46") || e === "ecashPeek" || e === "drivePeek" || e === "receiptsPeek" || Km.has(e);
}
function Om(e) {
  return Am[e] ?? null;
}
const pd = "bitlogin:account-handoff:v1", Ya = /^[0-9a-f]{64}$/u, Tc = (e) => Array.from(e, (t) => t.toString(16).padStart(2, "0")).join(""), Nc = (e) => typeof e == "string" && Ya.test(e) ? Uint8Array.from(e.match(/.{2}/gu), (t) => Number.parseInt(t, 16)) : null, Cc = (e) => !!e && typeof e == "object" && typeof e.id == "string" && typeof e.pubkey == "string";
function Tm(e, t, o, n) {
  if (!Ya.test(t)) throw new Error("No key to seal to.");
  if (Dn(o) !== o) throw new Error("That is not a page's address.");
  const r = se();
  try {
    const s = new B(r.slice()), a = JSON.stringify({
      purpose: pd,
      site: o,
      at: Math.floor(n),
      key: Tc(e.everydayPrivateKey),
      accountId: e.accountId,
      recoveryPublicKey: e.recoveryPublicKey,
      activeCredentialEvent: e.activeCredentialEvent,
      activeRecoveryEvent: e.activeRecoveryEvent,
      ...e.connectionVaultRoot ? { vaultRoot: Tc(e.connectionVaultRoot) } : {},
      ...typeof e.vaultEnabled == "boolean" ? { vaultEnabled: e.vaultEnabled } : {},
      ...typeof e.everydayKeyDerived == "boolean" ? { everydayKeyDerived: e.everydayKeyDerived } : {}
    });
    return { senderPublicKey: s.getPublicKey(), payload: s.nip44Encrypt(t, a) };
  } finally {
    r.fill(0);
  }
}
function Nm(e, t) {
  let o;
  try {
    o = JSON.parse(e);
  } catch {
    throw new Error("That isn't a sign-in.");
  }
  if (o.purpose !== pd) throw new Error("That isn't a sign-in for this page.");
  if (o.site !== t) throw new Error("That sign-in is for another address.");
  const n = Nc(o.key);
  if (!n || typeof o.accountId != "string" || typeof o.recoveryPublicKey != "string" || !Ya.test(o.recoveryPublicKey) || !Cc(o.activeCredentialEvent) || !Cc(o.activeRecoveryEvent))
    throw n && n.fill(0), new Error("That isn't a sign-in.");
  const r = Nc(o.vaultRoot);
  return {
    everydayPrivateKey: n,
    accountId: o.accountId,
    recoveryPublicKey: o.recoveryPublicKey,
    activeCredentialEvent: o.activeCredentialEvent,
    activeRecoveryEvent: o.activeRecoveryEvent,
    ...r ? { connectionVaultRoot: r } : {},
    ...typeof o.vaultEnabled == "boolean" ? { vaultEnabled: o.vaultEnabled } : {},
    everydayKeyDerived: o.everydayKeyDerived === !0
  };
}
const Cm = 24 * 3600, Mm = 12 * 3600;
function Mc() {
  if (u.signerOnly || !u.accountId || Re || !ke(D())) throw new Error("That is done on BitLogin's own account page.");
}
typeof globalThis.fetch == "function" && (globalThis.fetch = Eh(globalThis.fetch.bind(globalThis), D(), [Zs]));
const u = {
  signer: null,
  everydayPrivateKey: null,
  accountId: null,
  recoveryPublicKey: null,
  activeCredentialEvent: null,
  activeRecoveryEvent: null,
  pendingRecovery: null,
  everydayKeyDerived: !1,
  connectionVaultRoot: null,
  vaultKnown: !1,
  vault: null,
  signerOnly: !1,
  app: null,
  site: null,
  profile: null,
  remember: !1,
  grantAt: null,
  relays: [],
  family: null,
  memberOf: null,
  guest: null,
  visitor: !1,
  device: null,
  deviceGrant: null,
  vr: !1,
  more: []
};
let ge = null, qe = null, Ic = gh, ar = Sh, ve = null, Fo = null, ir = null, L = null, K = [...ia], G = [...ca];
const w = new Kf();
Of((e) => w.takePort(e));
w.onClosedUnder = () => Bm();
let Yr = !1, Is = !1;
function Dc(e) {
  Yr || (K = e.vaultRelays), Is || (G = e.discoveryRelays);
}
const Ds = "wss://relay.bitblocks.network";
let ft = null;
async function Im() {
  const { signer: e } = A(), t = Ze([.../* @__PURE__ */ new Set([...H(u.relays), ...K])].slice(0, 16));
  try {
    return await cu({ signer: e, store: w, relays: t });
  } finally {
    t.closeAll();
  }
}
const ht = async () => {
  const { sure: e, ...t } = await Im().catch(() => ({ stopped: [], added: [], left: [], at: 0, sure: !1 }));
  return { used: Ap(K, t), notTo: Kp(t), choices: t, sure: e };
};
async function gd(e) {
  const { signer: t } = A();
  if (!u.activeCredentialEvent || !u.activeRecoveryEvent) throw new Error("No active capsule events are known in this session yet.");
  const o = await ap({ relayUrls: e, credentialEvent: u.activeCredentialEvent, recoveryEvent: u.activeRecoveryEvent });
  return await lu({ signer: t, store: w }, Tp(await _a({ signer: t, store: w }), o, Date.now() / 1e3)).catch(() => {
  }), o;
}
async function Ls(e) {
  const { signer: t } = A();
  if (!u.activeCredentialEvent || !u.activeRecoveryEvent) throw new Error("No active capsule events are known in this session yet.");
  const o = await jl({ relayUrls: e, credentialEvent: u.activeCredentialEvent, recoveryEvent: u.activeRecoveryEvent });
  return await lu({ signer: t, store: w }, Cp(await _a({ signer: t, store: w }), o, Date.now() / 1e3)).catch(() => {
  }), o;
}
async function Dm(e) {
  const t = se(), o = _(t), n = Math.floor(Date.now() / 1e3), r = (l, d, y) => pe({ pubkey: o, kind: l, created_at: n, tags: d, content: y }, t), s = new B(t), a = r(30078, [["d", "bitlogin-relay-test"], ["expiration", String(n + 3600)]], s.nip44Encrypt(o, "A test of this relay. Nothing is in it.".padEnd(3e3))), i = new F([e], { authPrivateKey: t, atOnce: 1 });
  let c = !1;
  try {
    const l = (await i.publishAll(a, 8e3))[0].result, d = l.ok || !/connecting to relay|Not connected|Timed out/u.test(l.message), y = l.ok ? (await i.queryQuorum({ kinds: [30078], authors: [o], limit: 1 }, 8e3)).outcomes[0].events.some((p) => p.id === a.id) : !1;
    c = l.ok;
    const f = $p(d ? l : null, y);
    if (f) throw new Error(f);
  } finally {
    c && await i.publishAll(r(5, [["e", a.id], ["a", `30078:${o}:bitlogin-relay-test`], ["k", "30078"]], ""), 4e3).catch(() => []), i.closeAll(), b(t);
  }
}
const Lc = "bitlogin:copies:v1:";
let vd = !1;
async function Lm() {
  if (!u.signer || u.signerOnly || !u.activeCredentialEvent || !u.activeRecoveryEvent || !vd && (Yr || !ke(D()) || be(D()))) return;
  const e = u.signer.getPublicKey(), t = async () => Gp({
    mark: qp(await w.get(Lc + e).catch(() => null)),
    save: (n) => w.set(Lc + e, JSON.stringify(n)),
    relays: async () => {
      const { used: n, notTo: r, sure: s } = await ht();
      return s ? bt(n, r) : null;
    },
    bitrelay: K.includes(Ds) ? Ds : "",
    look: gd,
    send: Ls,
    still: () => u.signer?.getPublicKey() === e && !$e(),
    now: () => Date.now() / 1e3
  }), o = typeof navigator > "u" ? void 0 : navigator.locks;
  await (o ? o.request(`bitlogin:copies:${e}`, { ifAvailable: !0 }, (n) => n ? t() : void 0) : t());
}
const xm = 1500, Qa = new km();
let R = null, qo = Date.now();
const Um = /* @__PURE__ */ new Set(["configure", "lockStatus", "lockOpen", "restoreSession", "getSessionStatus", "logout"]), md = "bitlogin:taken-back:v1:";
async function xc(e) {
  try {
    const t = await w.get(md + e);
    return (t ? cl(JSON.parse(t)) : null) ?? ts;
  } catch {
    return ts;
  }
}
function cr(e, t) {
  try {
    return cl(JSON.parse(e.nip44Decrypt(e.getPublicKey(), t)));
  } catch {
    return null;
  }
}
function Le() {
  ee(), R && b(R), R = null;
}
Tf(Le);
Nf((e) => {
  if (R) {
    if (e === "off") {
      b(R), R = null;
      return;
    }
    Le(), it({ notify: "locked" });
  }
});
let On = !1, Tn = null;
async function Sn() {
  u.signerOnly && u.site && await w.set(ku(u.site), "1").catch(() => {
  });
}
let Pr = "";
function $e() {
  return Tn !== null && u.signer === Tn;
}
const $m = "This browser's BitLogin data was cleared, so you're signed out here. Sign in again.";
function Bm() {
  On || (On = !0, Fm().finally(() => On = !1));
}
async function Fm() {
  if (!u.signer || !u.everydayPrivateKey || $e()) return;
  const e = u.signer, t = e.getPublicKey(), o = u.signerOnly, n = u.site;
  await pg(
    () => fg(w, { pubkey: t, signerOnly: o, site: n, keptSlot: X(t) }),
    () => u.signer === e
  ) !== !1 || u.signer !== e || !u.everydayPrivateKey || (Tn = e, Pr = t, Gm(u.everydayPrivateKey.slice(), [...u.relays]), it({ notify: "signed-out", why: "storage-cleared" }), Qa.run(null, async () => {
    u.signer === e && Le();
  }).catch(() => {
  }).finally(() => {
    Tn === e && (Tn = null);
  }));
}
async function qm(e) {
  const t = Fe, o = vg(e), n = [.../* @__PURE__ */ new Set([...t.relays, ...K])].slice(0, 16), r = Ze(n);
  try {
    const s = await id({ signer: t.signer, store: new Ea(), relays: r }, o);
    if (s.unsaved) throw new Error(bg(mg(o.keep)));
    return { ...s, mints: [...new Set(s.tokens.map((a) => a.mint))], signedOut: !0 };
  } finally {
    r.closeAll();
  }
}
function Uc() {
  return Object.assign(new Error("This browser's BitLogin data was cleared, so you're signed out here."), { code: "no-seed-here" });
}
const bd = 60 * 6e4;
let kd = bd, Fe = null;
function Gm(e, t) {
  $c(), Fe = { signer: new B(e), relays: t, timer: setTimeout($c, kd) };
}
function $c() {
  Fe && (clearTimeout(Fe.timer), Fe.signer.destroy(), Fe = null);
}
async function Nt() {
  const e = await Te(w);
  return e ? {
    on: !0,
    // Locked with nothing in the active slot too, where other accounts are kept: theirs are sealed under it.
    locked: !R && (await ze(w) === "locked" || (await te(w)).length > 0),
    device: !!e.device,
    ...e.device ? { credentialId: e.device.credentialId } : {},
    triesLeft: Math.max(0, wr.tries - e.tries)
  } : { on: !1, locked: !1, device: !1, triesLeft: 0 };
}
function A() {
  if ($e()) throw new Error($m);
  if (!u.signer || !u.everydayPrivateKey)
    throw new Error("No identity is unlocked in this session.");
  return { signer: u.signer, everydayPrivateKey: u.everydayPrivateKey };
}
function me() {
  const e = A();
  if (!u.signerOnly || u.app || !u.site) throw new Error("refused");
  return { ...e, site: u.site };
}
const Qr = "bitlogin:world-counts:v1:", Vm = "bitlogin:follows-seen:v1:", Wm = "bitlogin:bag-kept:v1:", Jm = "bitlogin:bag-day:v1:", za = /* @__PURE__ */ new Map(), xs = new Zg();
let Ct = null;
async function jm(e, t) {
  const o = e.getPublicKey();
  if (!t && Ct && Ct.of === o && Date.now() - Ct.at < 6e5) return Ct.setting;
  const n = $([...K].slice(0, 9));
  try {
    const r = await xu({ signer: e, store: w, relays: n }).catch(() => ({ relay: "", on: !1, at: 0 }));
    return Ct?.of !== o && xs.clear(), Ct = { of: o, setting: r, at: Date.now() }, r;
  } finally {
    n.closeAll();
  }
}
async function fe(e, t, o, n = !0) {
  return await Sd(`${e}:${t}`, o, n, n && await _d(t)) === "ok";
}
const Ed = () => typeof navigator > "u" ? void 0 : navigator.locks, Ar = () => Yp({ store: w, prefix: Qr, memory: za, now: () => Date.now(), locks: Ed() }).catch(() => {
}), Sd = async (e, t, o, n) => {
  const r = await Hp({ store: w, memory: za, key: Qr + e, limits: t, write: o, outlives: n, now: () => Date.now(), locks: Ed() });
  return o && Ar(), r;
}, Hm = (e) => j(w, u.family && ie(e, u.family) ? u.family : e, Date.now() / 1e3);
async function _d(e) {
  if (u.visitor || u.guest) return !0;
  const t = await Hm(e);
  return !!t && !!u.everydayPrivateKey && _(t.everydayPrivateKey) === _(u.everydayPrivateKey);
}
const Go = {
  note: { burst: Me.burst, perMs: Me.perMs, hourly: Me.hourly },
  pass: { burst: Me.passBurst, perMs: Me.perMs, hourly: Me.passHourly },
  public: jt.public,
  sensitive: jt.sensitive
}, Ym = { burst: Me.visitorPassBurst, perMs: Me.perMs, hourly: Me.visitorPassHourly };
function Vo() {
  if (!u.signerOnly || !u.app) throw new Error("refused");
  return u.app;
}
function ee() {
  Kr.closeAll(), u.signer?.destroy(), u.everydayPrivateKey && u.everydayPrivateKey.fill(0), u.signer = null, u.everydayPrivateKey = null, u.accountId = null, u.recoveryPublicKey = null, u.activeCredentialEvent = null, u.activeRecoveryEvent = null, u.everydayKeyDerived = !1, u.vault?.destroy(), u.vault = null, u.connectionVaultRoot && u.connectionVaultRoot.fill(0), u.connectionVaultRoot = null, u.vaultKnown = !1, u.signerOnly = !1, u.app = null, u.site = null, u.profile = null, u.remember = !1, u.grantAt = null, u.relays = [], u.family = null, u.memberOf = null, u.guest = null, u.visitor = !1, u.device = null, u.deviceGrant = null, u.vr = !1, u.more = [], u.pendingRecovery && (u.pendingRecovery.recoveryPrivateKey.fill(0), u.pendingRecovery.everydayPrivateKey.fill(0), u.pendingRecovery = null);
}
function Bc(e) {
  return ee(), u.pendingRecovery = e, u.signer = new B(e.everydayPrivateKey), u.everydayPrivateKey = e.everydayPrivateKey, u.accountId = e.accountId, u.recoveryPublicKey = e.recoveryPublicKey, u.activeRecoveryEvent = e.currentRecoveryEvent, u.everydayKeyDerived = e.everydayKeyDerived, Us(
    e.currentRecoveryPayload.connection_vault_root ? de(e.currentRecoveryPayload.connection_vault_root) : void 0
  ), Fs(), {
    everydayPublicKey: e.everydayPublicKey,
    accountId: e.accountId,
    generalRelays: e.generalRelays,
    dmRelays: e.dmRelays,
    chainWarning: e.chainWarning,
    everydayKeyDerived: e.everydayKeyDerived
  };
}
function Us(e, t) {
  u.connectionVaultRoot = e ?? null, u.vaultKnown = !0, u.vault = null, t && b(t);
}
async function Ke() {
  if (On || $e() || !u.everydayPrivateKey || !u.accountId || !u.recoveryPublicKey || !u.activeCredentialEvent || !u.activeRecoveryEvent)
    return;
  const e = await Te(w);
  e && !R && (await pr(w), await $s());
  const t = {
    everydayPrivateKey: u.everydayPrivateKey,
    accountId: u.accountId,
    recoveryPublicKey: u.recoveryPublicKey,
    activeCredentialEvent: u.activeCredentialEvent,
    activeRecoveryEvent: u.activeRecoveryEvent,
    ...u.connectionVaultRoot ? { connectionVaultRoot: u.connectionVaultRoot } : {},
    ...u.vaultKnown ? { vaultEnabled: u.connectionVaultRoot !== null } : {},
    everydayKeyDerived: u.everydayKeyDerived
  }, o = e && R ? R : null;
  await Wt(w, t, o);
  const n = _(u.everydayPrivateKey);
  await Wt(w, t, o, X(n));
  const r = gs(await te(w), n, Date.now() / 1e3);
  for (const s of r.dropped) await Ne(w, X(s));
  await Ce(w, r.list), await Pd();
}
async function $s() {
  for (const e of await te(w)) await Ne(w, X(e.pubkey));
  await Ce(w, []);
}
async function Fc(e, t) {
  const o = u.everydayPrivateKey ? _(u.everydayPrivateKey) : "";
  let n = await te(w);
  for (const r of n) {
    if (r.pubkey === o) continue;
    const s = await Jt(w, e, X(r.pubkey));
    s ? (await Wt(w, s, t, X(r.pubkey)), s.everydayPrivateKey.fill(0), s.connectionVaultRoot?.fill(0)) : (await Ne(w, X(r.pubkey)), n = Er(n, r.pubkey));
  }
  await Ce(w, n);
}
async function Qm(e, t = null) {
  const o = tt(await w.get(nt).catch(() => {
  }));
  if (!o) return null;
  const n = await Jt(w, R).catch(() => null);
  if (!n || _(n.everydayPrivateKey) !== o.pubkey) return null;
  ee(), u.signer = new B(n.everydayPrivateKey), u.everydayPrivateKey = n.everydayPrivateKey, u.signerOnly = !0, u.app = t ? { site: e, permissions: t } : null, u.site = e, u.visitor = !0, await Sn(), u.remember = !1, u.profile = null, u.relays = [], u.more = t ? [] : [...ki];
  const r = (await te(w).catch(() => [])).find((i) => i.pubkey === o.pubkey), s = r?.name || o.name, a = sv(await co(w), e, o.pubkey);
  return {
    restored: !0,
    everydayPublicKey: o.pubkey,
    until: Math.floor(Date.now() / 1e3) + Mm,
    ...s ? { name: s } : {},
    ...r?.picture ? { profile: { picture: r.picture } } : {},
    ...t ? { permissions: t } : { more: [...ki] },
    visitor: !0,
    ...a && !t ? { noAsk: !0 } : {}
  };
}
async function wn(e) {
  let t = "";
  const o = await Jt(w, R, e, (n) => t = n);
  return o ? (ee(), u.signer = new B(o.everydayPrivateKey), u.everydayPrivateKey = o.everydayPrivateKey, u.accountId = o.accountId, u.recoveryPublicKey = o.recoveryPublicKey, u.activeCredentialEvent = o.activeCredentialEvent, u.activeRecoveryEvent = o.activeRecoveryEvent, u.everydayKeyDerived = o.everydayKeyDerived ?? !1, u.connectionVaultRoot = o.connectionVaultRoot ?? null, u.vaultKnown = o.vaultEnabled !== void 0, e === void 0 && await Pd(), Rd(), {
    restored: !0,
    everydayPublicKey: u.signer.getPublicKey(),
    accountId: o.accountId,
    everydayKeyDerived: u.everydayKeyDerived
  }) : { restored: !1, ...t ? { why: t } : {} };
}
async function Pd() {
  if (!u.signer || On || $e()) return;
  const e = u.signer.getPublicKey(), t = tt(await w.get(nt).catch(() => {
  }))?.pubkey ?? "";
  await ih(w, { pubkey: e, npub: Kn(e) }), t !== e && Ad();
}
async function pn() {
  const e = tt(await w.get(nt).catch(() => {
  }));
  await sh(w), e && Ad();
}
function Ad() {
  try {
    if (typeof BroadcastChannel > "u") return;
    const e = new BroadcastChannel(ah);
    e.postMessage({ account: !0 }), e.close();
  } catch {
  }
}
const lr = 37303;
async function qc(e, t) {
  let o = [];
  const n = $([.../* @__PURE__ */ new Set([...G, ...K])].slice(0, 8));
  try {
    o = Ge((await n.queryQuorum({ kinds: [Ve], authors: [t], limit: 2 }, 4e3)).outcomes.flatMap((s) => s.events), t);
  } finally {
    n.closeAll();
  }
  const r = $([.../* @__PURE__ */ new Set([...o, ...u.relays, ...K])].slice(0, 16));
  try {
    return { event: e, accepted: Z(await r.publishAll(e, 6e3)) };
  } finally {
    r.closeAll();
  }
}
function D() {
  try {
    return new URL(self.location.href).origin;
  } catch {
    return "";
  }
}
const Wo = "bitlogin:held:v1:", Xa = 3e3, Gc = 2500, Kr = new _m(Xa), $ = (e) => {
  const t = new F(e, {
    connectTimeoutMs: Xa,
    connectionFor: Kr.connectionFor,
    notWaitedFor: Kr.notWaitedFor,
    heard: Kr.heard
  }), o = t.queryQuorum.bind(t);
  return t.queryQuorum = (n, r = Gc) => o(n, Math.min(r, Gc)), t;
}, zm = 1500, Ze = (e) => {
  const t = $(e);
  return t.publishAll = (o, n) => t.publishEnough(o, n, 2, zm), t;
}, Mt = (e) => jv(e, (t) => $([t]));
function Ye() {
  if (!ke(D())) throw new Error("That is done at BitLogin's own address.");
}
function Jo(e) {
  if (e === void 0) return D();
  const t = Ie(e);
  if (!t || !ke(D())) throw new Error("A wallet connection is for this site only.");
  return t;
}
function Bs() {
  if (!u.signer) throw new Error("No identity is unlocked in this session.");
  if (!u.connectionVaultRoot)
    throw new Error(
      u.vaultKnown ? "This account predates the Connection Vault. Enable it from your BitLogin account manager (recovery phrase required)." : "Sign in again to use wallet connections on this device."
    );
  return u.vault ??= new ug(u.connectionVaultRoot.slice()), u.vault;
}
function gn(e) {
  const { record: t } = e, o = {
    connectionId: t.connection_id,
    connectionType: t.connection_type,
    label: t.label,
    state: t.state,
    origin: t.application_binding.origin,
    createdAt: t.created_at,
    updatedAt: t.updated_at
  };
  if (t.connection_type === "nwc" && t.state !== "deleted") {
    const n = t.credential;
    o.walletPubkey = n.wallet_pubkey, o.relayCount = n.relays?.length;
  }
  return o;
}
async function Rr() {
  const e = Bs(), t = await e.listConnections({ relayUrls: K, store: w });
  return {
    vault: e,
    connections: t.connections.filter((o) => o.record.state !== "deleted"),
    rollbackWarnings: t.rollbackWarnings,
    unreadable: t.unreadable,
    truncated: t.truncated,
    quorumMet: t.quorumMet
  };
}
async function jo(e) {
  const { vault: t, connections: o } = await Rr(), n = o.find((r) => r.record.connection_id === e);
  if (!n) throw new Error("That connection no longer exists.");
  return { vault: t, connection: n };
}
let mt = null, We = null;
function Vc(e) {
  it({ notify: "nip46-auth-url", url: e });
}
function vn() {
  if (!mt) throw new Error("No remote signer is connected.");
  return mt;
}
function ur() {
  We && (We.abort.abort(), b(We.clientSecretKey), We = null);
}
function Kd(e) {
  const t = e.buildLogoutEvent();
  e.close(), t && e.publishCourtesy(t);
}
function Wc(e, t) {
  mt && Kd(mt.client), mt = { client: e, userPubkey: t };
}
async function It(e) {
  const { signer: t } = A();
  if (!u.signerOnly || !u.vr || !u.site) throw new Error("refused");
  const o = t.getPublicKey(), n = $([.../* @__PURE__ */ new Set([...u.relays, ...K])].slice(0, 12));
  let r = [];
  try {
    const c = (await n.queryQuorum({ kinds: [bi], authors: [o], limit: 2 }, 4e3)).outcomes.flatMap((l) => l.events).filter((l) => l.kind === bi && l.pubkey === o && C(l)).sort((l, d) => d.created_at - l.created_at)[0];
    r = [...new Set((c?.tags ?? []).filter((l) => l[0] === "relay").map((l) => ef(l[1])).filter(Boolean))].slice(0, 8);
  } finally {
    n.closeAll();
  }
  if (!r.length) return 0;
  const s = qg(t, Fg(e, u.site), Date.now() / 1e3), a = $(r);
  try {
    return (await a.publishAll(s, 6e3)).filter((i) => i.result.ok).length;
  } finally {
    a.closeAll();
  }
}
async function Jc(e) {
  const { signer: t } = A(), o = t.getPublicKey();
  if (e.kind !== 0 && e.kind !== 10002) throw new Error(J);
  const n = [.../* @__PURE__ */ new Set([...u.relays, ...G, ...K])].slice(0, 12);
  if (n.length === 0) throw new Error(`What you have now couldn't be read, so it can't be changed from here. ${J}`);
  const r = $(n);
  let s, a = !1;
  try {
    const i = await r.queryQuorum({ kinds: [e.kind], authors: [o], limit: 2 }, 4e3);
    a = i.respondedCount > 0, s = i.outcomes.flatMap((c) => c.events).filter((c) => c.kind === e.kind && c.pubkey === o && C(c)).sort((c, l) => l.created_at - c.created_at)[0];
  } finally {
    r.closeAll();
  }
  if (!a) throw new Error(`What you have now couldn't be read, so it can't be changed from here. Try again, or ${J[0].toLowerCase()}${J.slice(1)}`);
  if (e.kind === 0 && !wh(e.content, s?.content ?? "{}")) throw new Error(`Your lightning address and verified name are changed only on BitLogin's own page. ${J}`);
  if (e.kind === 10002 && !ph(e.tags, s?.tags ?? [])) throw new Error(`A few relays can be added from here, after the ones you have. Anything else in your relay list is changed only on BitLogin's own page. ${J}`);
}
let Nn = null;
const Ho = () => {
  const e = Nn;
  if (Nn = null, !!e) {
    e.wait();
    for (const t of e.closers)
      try {
        t();
      } catch {
      }
  }
};
async function Fs() {
  if (!u.everydayPrivateKey || u.signerOnly) return;
  const e = Math.floor(Date.now() / 1e3);
  await w.set(mn(_(u.everydayPrivateKey)), Zo({ at: e, checkedAt: e, seenAt: 0 })).catch(() => {
  }), Rd();
}
async function Rd() {
  if (!u.signer || !qs()) return;
  const e = u.signer, t = D(), o = e.getPublicKey(), n = `${Ut}:${o}`, s = ((c) => {
    try {
      return typeof c == "string" ? rs(JSON.parse(c)) : null;
    } catch {
      return null;
    }
  })(await w.get(n).catch(() => {
  })) ?? Ei;
  if (!Si(s, t)) return;
  const a = [.../* @__PURE__ */ new Set([...H(u.relays), ...K])].slice(0, 12), i = $(a);
  try {
    const c = await i.queryQuorum({ kinds: [pt], authors: [o], "#d": [Ut], limit: 2 }, 5e3);
    if (c.respondedCount < Math.min(2, a.length) || u.signer !== e) return;
    const l = Date.now() / 1e3, d = il(c.outcomes.flatMap((v) => v.events), o, Ut, l);
    let y = null;
    if (d) {
      try {
        y = rs(JSON.parse(e.nip44Decrypt(o, d.content)));
      } catch {
        y = null;
      }
      if (!y) return;
    }
    const f = _i(y ?? Ei, s);
    if (!Si(f, t)) return void await w.set(n, Ko(f)).catch(() => {
    });
    const p = _i(f, { apps: [{ site: t, at: Math.floor(l) }] }), h = e.signEvent({
      kind: pt,
      created_at: Math.max(Math.floor(l), (d?.created_at ?? 0) + 1),
      tags: [["d", Ut]],
      content: e.nip44Encrypt(o, Ko(p))
    });
    Z(await i.publishAll(h, 6e3)) >= Math.min(2, a.length) && await w.set(n, Ko(p)).catch(() => {
    });
  } catch {
  } finally {
    i.closeAll();
  }
}
async function jc(e, t, o) {
  const n = rf(e), r = async () => nf(await w.get(n).catch(() => {
  }), Date.now() / 1e3);
  let s = o ? null : await r();
  for (let y = 0; s?.pending && y < 6e3; y += 300)
    await new Promise((f) => setTimeout(f, 300)), s = await r();
  if (s?.pending) return null;
  if (s) return s;
  const a = Date.now() / 1e3;
  await w.set(n, JSON.stringify({ at: Math.floor(a), pending: !0 })).catch(() => {
  });
  const i = $(t);
  let c, l;
  try {
    [c, l] = await Promise.all([
      i.queryQuorum({ kinds: [pt], authors: [e], "#d": [hr], limit: 2 }, 5e3),
      i.queryQuorum({ kinds: [Ve], authors: [e], limit: 2 }, 5e3)
    ]);
  } catch (y) {
    throw await w.delete(n).catch(() => {
    }), y;
  } finally {
    i.closeAll();
  }
  const d = { at: Math.floor(a), asked: t.length, answered: c.respondedCount, records: c.outcomes.flatMap((y) => y.events).slice(0, 24), lists: l.outcomes.flatMap((y) => y.events).slice(0, 24) };
  return await w.set(n, JSON.stringify(d)).catch(() => {
  }), d;
}
async function Yo(e, t, o) {
  const n = Xy(await w.get(mi(e)).catch(() => {
  }));
  if (!t) return n;
  const r = n ? es(n, t, o) : t;
  return await w.set(mi(e), ns(r)).catch(() => {
  }), r;
}
let Od = !1;
const qs = () => !u.signerOnly && !u.deviceGrant && !Od && !!D() && !zy.includes(D()), Xm = "bitlogin:lifted:v1:", Gs = "bitlogin:guest-more:v1:";
async function Hc(e, t, o) {
  try {
    const n = JSON.parse(await w.get(Gs + e) ?? "null");
    return !n || n.v !== 1 || n.pubkey !== t || typeof n.until != "number" || o >= n.until ? [] : ce(n.more);
  } catch {
    return [];
  }
}
function dr(e) {
  const t = e, o = Dn(t.site);
  if (!o) throw new Error("Not a site.");
  const n = typeof t.family == "string" && V(t.family) && ie(o, t.family) ? t.family : null;
  return { site: o, family: n };
}
function yr(e) {
  const t = e;
  return !t || typeof t != "object" || typeof t.senderPublicKey != "string" || !/^[0-9a-f]{64}$/u.test(t.senderPublicKey) || typeof t.payload != "string" || t.payload.length === 0 || t.payload.length > 2e5 ? null : { senderPublicKey: t.senderPublicKey, payload: t.payload };
}
const he = (e) => Object.assign(new Error(`carry: ${e}`), { code: `carry-${e}` });
async function Vs(e, t, o = "") {
  if (u.signerOnly && !ic.has(e) && !(u.vr && Dg.has(e)))
    throw new Error("This session can only sign. Sign in at your own BitLogin page for anything else.");
  if (u.signerOnly && !ic.has(e) && !Lg(e, t, (n) => li.some((r) => r.pubkey === n) || be(D())))
    throw new Error("This session can only sign. Sign in at your own BitLogin page for anything else.");
  if (u.deviceGrant && !Cg.has(e)) throw Object.assign(new Error(ch), { code: "from-phone" });
  if (!R) {
    const n = Cf();
    n && await Te(w) ? R = n : n && b(n);
  }
  switch (R && e !== "configure" && !Mf() && Date.now() - qo > wr.idleSec * 1e3 && Le(), Um.has(e) || (qo = Date.now(), If()), e) {
    // ---- The optional lock (lock.ts) ----
    case "lockStatus":
      return Nt();
    // Turn it on, or change the PIN. Only with a full session unlocked: the key that is sealed is the one in hand.
    case "lockEnable": {
      if (A(), await Te(w) && !R) throw new Error("Unlock first.");
      const n = await Bf(w, t.pin, R ?? void 0);
      return await Fc(R, n), R && b(R), R = n, await Ke(), er(n), Nt();
    }
    case "lockSetDevice": {
      if (A(), !R) throw new Error("Turn the lock on first.");
      const n = t, r = de(String(n.prfOutput));
      try {
        await $f(w, R, String(n.credentialId), r);
      } finally {
        b(r);
      }
      return Nt();
    }
    case "lockRemoveDevice": {
      if (A(), !R) throw new Error("Turn the lock on first.");
      return await Uf(w), Nt();
    }
    case "lockDisable": {
      if (A(), await Te(w) && !R) throw new Error("Unlock first.");
      return await Fc(R, null), await pr(w), R && b(R), R = null, await Ke(), Oo("off"), Nt();
    }
    case "lockNow": {
      if (!R) throw new Error("The lock is not on.");
      return Le(), Oo("locked"), Nt();
    }
    // Open it, with the PIN or with the device. A wrong try is counted; one too many removes the lock and the
    // cached session with it, and the user signs in again the ordinary way.
    case "lockOpen": {
      const n = t;
      let r;
      if (typeof n.prfOutput == "string") {
        const s = de(n.prfOutput);
        try {
          r = await Lf(w, s);
        } finally {
          b(s);
        }
      } else
        r = await xf(w, n.pin);
      if (r.ok) {
        R && b(R), R = r.lockKey, qo = Date.now();
        const s = await wn();
        if (s.restored && R && er(R), s.restored) return { ok: !0, left: wr.tries, removed: !1, ...s };
        if (await ze(w) === "none" && (await te(w)).length > 0)
          return R && er(R), { ok: !0, left: wr.tries, removed: !1, restored: !1 };
        await pr(w), Le(), r = { ok: !1, left: 0, removed: !0 };
      }
      return r.removed && (Le(), Oo("locked"), await $s(), await Xi(w), await pn()), { ok: !1, left: r.left, removed: r.removed, restored: !1 };
    }
    // ---- Signer hand-off (docs/sign-in-window.md) ----
    // The receiving side, first: a throwaway key for the hand-off to be sealed to.
    case "handoffBegin":
      return ge && b(ge), ge = se(), { recipientPublicKey: _(ge) };
    // The sending side: this worker has the session, and seals the everyday
    // key (only that) to the receiving worker's throwaway key.
    case "handoffExport": {
      const { everydayPrivateKey: n } = A(), r = se(), s = t;
      try {
        return cc(n, s.recipientPublicKey, r, s.app, {
          ...s.site !== void 0 ? { site: s.site } : {},
          // Who they are, as a world is told: an application too (2026-12-04, the owner: applications get the
          // profile, picture and about, as a world does). It still signs only what the user read and allowed.
          ...u.profile ? { profile: u.profile } : {},
          ...s.remember === !0 ? { remember: !0 } : {},
          ...s.family !== void 0 ? { family: s.family } : {},
          ...s.more !== void 0 ? { more: s.more } : {},
          // With the lock on, nothing is kept for any site: a key at rest in a site's storage would be a key
          // the lock does not cover. Every site is allowed for the visit, and asks at the sign-in address again.
          ...R ? { visitOnly: !0 } : {},
          // When it was allowed, by this worker's clock, and where the user writes: what a signer needs to
          // find out later whether the site was taken back (docs/take-back.md).
          at: Date.now() / 1e3,
          relays: u.relays
        });
      } finally {
        b(r);
      }
    }
    // The receiving side, last: open it with the throwaway key, which is
    // then gone. What results is a signer-only session, in memory. It is
    // never written to the session cache or the public record.
    // ---- What the embedded signer remembers for a site (signerGrant.ts) ----
    // Keep this hand-off for the site that asked, so the user is not asked again on its next page load. Only a
    // session that arrived by a hand-off is ever kept this way: a full session is never written as a grant.
    case "signerKeep": {
      const { everydayPrivateKey: n } = A();
      if (!u.signerOnly) throw new Error("Only a signer-only session can be remembered for a site.");
      const r = t, s = Date.now() / 1e3;
      if (!u.remember) return { kept: !1 };
      if (u.app && u.app.site !== r.site || u.site && u.site !== r.site) throw new Error("This hand-off was for another site.");
      const a = u.family ?? u.memberOf;
      if (a && !ie(r.site, a)) throw new Error("This hand-off was for another site.");
      u.family && !(await j(w, r.site, s))?.permissions && await Tt(w, r.site);
      const i = Og({ site: r.site, app: u.app, family: a, more: ce(u.more) });
      let c = !0;
      for (const l of i) {
        if (u.app && a && l.site === a) {
          const d = await j(w, a, s);
          if (d && _(d.everydayPrivateKey) === _(n)) continue;
        }
        c = await Oe(
          w,
          {
            site: l.site,
            everydayPrivateKey: n,
            // The application's own grant for as long as the signer worked out for it; the family's by its own name.
            // Way 2: never past the account's grant for the headset's own key.
            until: Math.min(u.app && a && l.site === a ? Lt(s) : r.until, u.deviceGrant ? Number(u.deviceGrant.tags.find((d) => d[0] === "expiration")?.[1]) || 0 : 1 / 0),
            ...r.name ? { name: r.name } : {},
            ...u.profile ? { profile: u.profile } : {},
            at: u.grantAt ?? Math.floor(s),
            ...u.relays.length ? { relays: u.relays } : {},
            signed: [],
            ...l.more ? { more: l.more } : {},
            ...l.memberOf ? { memberOf: l.memberOf } : {},
            ...u.device ? { device: u.device } : {},
            ...u.deviceGrant ? { deviceGrant: u.deviceGrant } : {},
            ...u.vr ? { vr: !0 } : {},
            ...l.permissions ? { permissions: l.permissions, signedSensitive: [] } : {}
          },
          s
        ) && c;
      }
      return { kept: c };
    }
    // The site's page was loaded again: what was kept for that site, if it is still in date, becomes a
    // signer-only session. It touches nothing a full session uses.
    // Whether a guest is kept here for a family: its public key, and nothing else of it. For BitLogin's own panel,
    // which says so and offers to secure it (docs/guest-accounts.md G3, G8).
    case "guestStatus": {
      const n = t.family, r = typeof n == "string" && V(n) ? await ne(w, n) : null;
      return r ? { pubkey: _(r.key) } : {};
    }
    // "Don't ask again in this world" (docs/no-allow.md NA2): only a world's own signer, for the account it holds
    // there, and only that world. Said by the person on BitLogin's page; the frame passes it on.
    case "noAskSet": {
      if (!u.signerOnly || !u.signer || !u.site || u.app) throw new Error("refused");
      return { kept: await av(w, u.site, u.signer.getPublicKey(), Date.now() / 1e3) };
    }
    // For BitLogin's own /sites/ page: never a world's signer.
    case "noAskList": {
      if (u.signerOnly) throw new Error("refused");
      return { list: await co(w) };
    }
    case "noAskForget": {
      if (u.signerOnly) throw new Error("refused");
      const n = t;
      if (typeof n.site != "string") throw new Error("No world named.");
      return await iv(w, n.site, typeof n.pubkey == "string" ? n.pubkey : void 0), {};
    }
    // Who is signed in to BitLogin, for a world's frame on BitLogin's own storage (docs/storage-access.md SA8, decided
    // 2026-12-09: being known needs no ask, acting does). Only the public key, name and picture.
    // A frame on its own store (a world's partition) is told nothing, as before.
    case "knownVisitor": {
      if (!Re) return {};
      const n = tt(await w.get(nt).catch(() => {
      }));
      if (!n) return {};
      const r = (await te(w).catch(() => [])).find((a) => a.pubkey === n.pubkey), s = r?.name || n.name;
      return { pubkey: n.pubkey, ...s ? { name: s } : {}, ...r?.picture ? { picture: r.picture } : {} };
    }
    // ---- Carrying a world's own store into BitLogin's own, once (docs/storage-access.md SA6) ----
    // Asked by BitLogin's own signer frame in a world, the first time it runs on BitLogin's own storage, of two workers
    // of its own: this one on BitLogin's own storage, and one on the world's own store, started for this alone. Only
    // that world's site and its family, as the browser reported them. Sealed from one to the other: the page that
    // passes it sees nothing but the sealed box. Nothing is ever written the other way.
    case "liftReady": {
      if (!Re) throw new Error("Only BitLogin's own storage takes what a world's store kept.");
      const { site: n, family: r } = dr(t), s = Date.now() / 1e3, a = `${Xm}${n}`;
      if (await w.get(a)) return { to: null, grant: !1, familyGrant: !1, guest: !1 };
      await w.set(a, String(Math.floor(s)));
      const i = !await j(w, n, s), c = !!r && !await j(w, r, s), l = !!r && De(r);
      return !i && !c && !l ? { to: null, grant: i, familyGrant: c, guest: l } : { to: await or(w, s), grant: i, familyGrant: c, guest: l };
    }
    case "liftSeal": {
      if (Re) throw new Error("Only a world's own store gives what it kept.");
      const { site: n, family: r } = dr(t), s = t;
      if (typeof s.to != "string" || !/^[0-9a-f]{64}$/u.test(s.to)) throw new Error("No box to seal to.");
      const a = Date.now() / 1e3, i = [s.grant === !0 ? await j(w, n, a) : null, s.familyGrant === !0 && r ? await j(w, r, a) : null].filter((l) => l !== null), c = s.guest === !0 && r && De(r) ? await ne(w, r) : null;
      try {
        if (!i.length && !c) return { sealed: null };
        const l = se();
        try {
          const d = new B(l.slice()), y = JSON.stringify({ grants: i.map(sc), ...c ? { guest: c.phrase } : {} });
          return { sealed: { senderPublicKey: d.getPublicKey(), payload: d.nip44Encrypt(s.to, y) } };
        } finally {
          b(l);
        }
      } finally {
        for (const l of i) b(l.everydayPrivateKey);
        c && b(c.key);
      }
    }
    case "liftOpen": {
      if (!Re) throw new Error("Only BitLogin's own storage takes what a world's store kept.");
      const { site: n, family: r } = dr(t), s = yr(t.sealed), a = await sr(w, Date.now() / 1e3);
      if (!a || !s)
        throw a && b(a), new Error("Nothing to open.");
      let i;
      try {
        i = JSON.parse(new B(a.slice()).nip44Decrypt(s.senderPublicKey, s.payload));
      } finally {
        b(a);
      }
      const c = Date.now() / 1e3, l = [];
      for (const y of Array.isArray(i.grants) ? i.grants.slice(0, 2) : []) {
        const f = ac(y);
        if (f)
          try {
            if (f.site !== n && f.site !== r || await j(w, f.site, c)) continue;
            await Oe(w, f, c) && l.push(f.site);
          } finally {
            b(f.everydayPrivateKey);
          }
      }
      let d = null;
      if (typeof i.guest == "string" && r && De(r)) {
        const y = await ne(w, r);
        y ? (d = await hm(w, r, i.guest).catch(() => null) === _(y.key) ? "same" : "apart", b(y.key)) : d = await Sr(w, r, i.guest).then(() => "kept").catch(() => null);
      }
      return { kept: l, guest: d };
    }
    // The panel's own sign-in, carried at the press of "Stay signed in across worlds" (SA6): the panel's worker, on its
    // own store, seals the account it is signed in as to a one-time key on BitLogin's own storage. The same account,
    // signed in there once, and from then on in every world. Never where BitLogin's own storage has its lock on: a
    // sign-in there turns the lock off, and that is the person's to do.
    case "liftSessionReady": {
      if (!Re) throw new Error("Only BitLogin's own storage takes a sign-in.");
      return await Te(w) ? { to: null, why: "locked" } : { to: await or(w, Date.now() / 1e3) };
    }
    case "liftSessionSeal": {
      if (Re) throw new Error("Only a world's own store gives its sign-in.");
      const n = t.to;
      if (typeof n != "string" || !/^[0-9a-f]{64}$/u.test(n)) throw new Error("No box to seal to.");
      const s = u.signer && !u.signerOnly && u.everydayPrivateKey && u.accountId && u.recoveryPublicKey && u.activeCredentialEvent && u.activeRecoveryEvent ? {
        everydayPrivateKey: u.everydayPrivateKey.slice(),
        accountId: u.accountId,
        recoveryPublicKey: u.recoveryPublicKey,
        activeCredentialEvent: u.activeCredentialEvent,
        activeRecoveryEvent: u.activeRecoveryEvent,
        ...u.connectionVaultRoot ? { connectionVaultRoot: u.connectionVaultRoot.slice() } : {},
        ...u.vaultKnown ? { vaultEnabled: u.connectionVaultRoot !== null } : {},
        everydayKeyDerived: u.everydayKeyDerived
      } : await Jt(w, R).catch(() => null);
      if (!s) return { sealed: null };
      const a = se();
      try {
        const i = new B(a.slice()), c = JSON.stringify({
          key: Array.from(s.everydayPrivateKey, (l) => l.toString(16).padStart(2, "0")).join(""),
          accountId: s.accountId,
          recoveryPublicKey: s.recoveryPublicKey,
          activeCredentialEvent: s.activeCredentialEvent,
          activeRecoveryEvent: s.activeRecoveryEvent,
          ...s.connectionVaultRoot ? { vaultRoot: Array.from(s.connectionVaultRoot, (l) => l.toString(16).padStart(2, "0")).join("") } : {},
          ...typeof s.vaultEnabled == "boolean" ? { vaultEnabled: s.vaultEnabled } : {},
          ...typeof s.everydayKeyDerived == "boolean" ? { everydayKeyDerived: s.everydayKeyDerived } : {}
        });
        return { sealed: { senderPublicKey: i.getPublicKey(), payload: i.nip44Encrypt(n, c) } };
      } finally {
        b(a), b(s.everydayPrivateKey), s.connectionVaultRoot && b(s.connectionVaultRoot);
      }
    }
    case "liftSessionOpen": {
      if (!Re) throw new Error("Only BitLogin's own storage takes a sign-in.");
      const n = yr(t.sealed), r = await sr(w, Date.now() / 1e3);
      if (!r || !n)
        throw r && b(r), new Error("Nothing to open.");
      let s;
      try {
        s = JSON.parse(new B(r.slice()).nip44Decrypt(n.senderPublicKey, n.payload));
      } finally {
        b(r);
      }
      const a = (l) => typeof l == "string" && /^[0-9a-f]{64}$/u.test(l) ? Uint8Array.from(l.match(/.{2}/gu), (d) => Number.parseInt(d, 16)) : null, i = a(s.key), c = (l) => !!l && typeof l == "object" && typeof l.id == "string";
      if (!i || typeof s.accountId != "string" || typeof s.recoveryPublicKey != "string" || !c(s.activeCredentialEvent) || !c(s.activeRecoveryEvent))
        throw i && b(i), new Error("That isn't a sign-in.");
      if (await Te(w))
        return b(i), { session: "locked" };
      if (await ze(w) !== "none") {
        const l = _(i), d = {
          everydayPrivateKey: i,
          accountId: s.accountId,
          recoveryPublicKey: s.recoveryPublicKey,
          activeCredentialEvent: s.activeCredentialEvent,
          activeRecoveryEvent: s.activeRecoveryEvent,
          ...a(s.vaultRoot) ? { connectionVaultRoot: a(s.vaultRoot) } : {},
          ...typeof s.vaultEnabled == "boolean" ? { vaultEnabled: s.vaultEnabled } : {},
          everydayKeyDerived: s.everydayKeyDerived === !0
        };
        try {
          await Wt(w, d, null, X(l));
          const y = gs(await te(w), l, Date.now() / 1e3);
          for (const f of y.dropped) await Ne(w, X(f));
          await Ce(w, y.list);
        } finally {
          b(i), d.connectionVaultRoot && b(d.connectionVaultRoot);
        }
        return { session: "beside" };
      }
      ee(), u.signer = new B(i.slice()), u.everydayPrivateKey = i, u.accountId = s.accountId, u.recoveryPublicKey = s.recoveryPublicKey, u.activeCredentialEvent = s.activeCredentialEvent, u.activeRecoveryEvent = s.activeRecoveryEvent, u.connectionVaultRoot = a(s.vaultRoot), u.vaultKnown = typeof s.vaultEnabled == "boolean", u.everydayKeyDerived = s.everydayKeyDerived === !0, u.signerOnly = !1;
      try {
        await Ke();
      } finally {
        Le();
      }
      return { session: "kept" };
    }
    case "liftDone": {
      if (Re) throw new Error("Only a world's own store lets go what it kept.");
      const { site: n, family: r } = dr(t), s = t;
      for (const a of Array.isArray(s.kept) ? s.kept : []) (a === n || r && a === r) && await Tt(w, a);
      return s.guest === !0 && r && await Bo(w, r).catch(() => {
      }), { done: !0 };
    }
    // ---- Bringing BitLogin's sign-ins to login.bitportal.network, once (docs/one-site-login.md) ----
    // The new address's worker makes a one-time key, only while it keeps nothing; bitlogin.network's worker, in the
    // window opened from it, seals what it keeps to that key, for that address only; the new address opens and keeps
    // it. The pages pass only the sealed box. Nothing at bitlogin.network is removed.
    case "moveReady": {
      if (!Ki(D())) throw new Error("Only BitLogin's new address takes sign-ins brought from its other one.");
      return !(await ze(w) === "none" && (await te(w)).length === 0 && !await Te(w)) || await w.get(Ri) ? { to: null } : { to: await or(w, Date.now() / 1e3) };
    }
    case "moveSeal": {
      const n = t;
      if (!th(D(), n.for)) throw new Error("Sign-ins kept here go only to BitLogin's own other address.");
      if (typeof n.to != "string" || !/^[0-9a-f]{64}$/u.test(n.to)) throw new Error("No box to seal to.");
      const r = await Te(w);
      if (r && !R) return { sealed: null, locked: !0 };
      const s = Date.now() / 1e3, a = [];
      try {
        const i = await Jt(w, R).catch(() => null);
        i && a.push(i);
        const c = [];
        for (const y of await te(w)) {
          const f = await Jt(w, R, X(y.pubkey)).catch(() => null);
          f && (a.push(f), c.push({ entry: y, session: Ti(f) }));
        }
        const l = await ne(w, Rt).catch(() => null), d = [];
        for (const y of await Ng(w).catch(() => [])) {
          if (y !== Rt && !ie(y, Rt)) continue;
          const f = await j(w, y, s).catch(() => null);
          f && d.push(f);
        }
        try {
          if (!i && !c.length && !l && !d.length) return { sealed: null };
          const y = JSON.stringify({
            v: 1,
            ...r && R ? { lock: { record: r, key: nh(R) } } : {},
            ...i ? { active: Ti(i) } : {},
            kept: c,
            ...l ? { guest: l.phrase } : {},
            grants: d.map(sc)
          }), f = se();
          try {
            const p = new B(f.slice());
            return { sealed: { senderPublicKey: p.getPublicKey(), payload: p.nip44Encrypt(n.to, y) } };
          } finally {
            b(f);
          }
        } finally {
          l && b(l.key);
          for (const y of d) b(y.everydayPrivateKey);
        }
      } finally {
        for (const i of a)
          b(i.everydayPrivateKey), i.connectionVaultRoot && b(i.connectionVaultRoot);
      }
    }
    case "moveOpen": {
      if (!Ki(D())) throw new Error("Only BitLogin's new address takes sign-ins brought from its other one.");
      const n = yr(t.sealed), r = await sr(w, Date.now() / 1e3);
      if (!r || !n)
        throw r && b(r), new Error("Nothing to open.");
      let s;
      try {
        s = JSON.parse(new B(r.slice()).nip44Decrypt(n.senderPublicKey, n.payload));
      } finally {
        b(r);
      }
      if (await ze(w) !== "none" || (await te(w)).length || await Te(w)) throw new Error("Something is kept here already.");
      const a = Date.now() / 1e3;
      await w.set(Ri, String(Math.floor(a)));
      const i = s.lock && typeof s.lock == "object" ? s.lock : null, c = i ? eh(i.key) : null;
      if (i && (!c || !await Df(w, i.record)))
        throw c && b(c), new Error("The lock didn't come with it.");
      R && b(R), R = c;
      let l = 0;
      const d = [];
      for (const h of Array.isArray(s.kept) ? s.kept.slice(0, 20) : []) {
        const g = Pu(JSON.stringify([h?.entry]))[0], v = Oi(h?.session);
        if (!g || !v) {
          v && b(v.everydayPrivateKey);
          continue;
        }
        try {
          if (_(v.everydayPrivateKey) !== g.pubkey) continue;
          await Wt(w, v, R, X(g.pubkey)), d.push(g), l++;
        } finally {
          b(v.everydayPrivateKey), v.connectionVaultRoot && b(v.connectionVaultRoot);
        }
      }
      d.length && await Ce(w, d);
      const y = typeof s.guest == "string" ? await Sr(w, Rt, s.guest).then(() => !0, () => !1) : !1;
      let f = 0;
      for (const h of Array.isArray(s.grants) ? s.grants.slice(0, 200) : []) {
        const g = ac(h);
        if (g)
          try {
            if (g.site !== Rt && !ie(g.site, Rt)) continue;
            await Oe(w, g, a) && f++;
          } finally {
            b(g.everydayPrivateKey);
          }
      }
      const p = Oi(s.active);
      if (p) {
        ee(), u.signer = new B(p.everydayPrivateKey.slice()), u.everydayPrivateKey = p.everydayPrivateKey, u.accountId = p.accountId, u.recoveryPublicKey = p.recoveryPublicKey, u.activeCredentialEvent = p.activeCredentialEvent, u.activeRecoveryEvent = p.activeRecoveryEvent, u.connectionVaultRoot = p.connectionVaultRoot ?? null, u.vaultKnown = typeof p.vaultEnabled == "boolean", u.everydayKeyDerived = p.everydayKeyDerived === !0, u.signerOnly = !1;
        const h = _(p.everydayPrivateKey);
        await Ke(), d.some((g) => g.pubkey === h) || l++;
      }
      return R && er(R), Le(), { accounts: l, guest: y, grants: f, locked: !!i };
    }
    case "signerRestore": {
      const n = t, r = Tg(await j(w, n.site, Date.now() / 1e3), n.asApplication === !0), s = !r && n.family !== void 0 && V(n.family) && ie(n.site, n.family) ? n.family : null, a = r ?? (s ? await j(w, s, Date.now() / 1e3) : null), i = n.asApplication === !0 && Qy(n.site) ? qt(n.permissions) : null;
      if (!a && n.visitor === !0 && Re && (n.asApplication !== !0 || i && Gt(n.site, i))) {
        const c = await Qm(n.site, i);
        if (c) return c;
      }
      if (!a || s && a.site !== s) {
        const c = n.family !== void 0 && V(n.family) && ie(n.site, n.family) && De(n.family) ? n.family : null, l = c ? n.guest === !0 ? await im(w, c).catch(() => null) : await ne(w, c) : null;
        return l ? (ee(), u.signer = new B(l.key), u.everydayPrivateKey = l.key, u.signerOnly = !0, u.app = null, u.site = n.site, await Sn(), u.guest = c, u.remember = !1, u.profile = null, u.relays = [], u.more = await Hc(n.site, u.signer.getPublicKey(), Date.now() / 1e3), { restored: !0, everydayPublicKey: u.signer.getPublicKey(), until: Math.floor(Date.now() / 1e3) + Cm, guest: !0, ...u.more.length ? { more: u.more } : {} }) : { restored: !1 };
      }
      return ee(), u.signer = new B(a.everydayPrivateKey), u.everydayPrivateKey = a.everydayPrivateKey, u.signerOnly = !0, u.app = a.permissions ? { site: a.site, permissions: a.permissions } : null, u.site = s ? n.site : a.site, await Sn(), u.family = s, u.memberOf = !s && a.memberOf ? a.memberOf : null, u.device = a.device ?? null, u.deviceGrant = a.deviceGrant ?? null, u.vr = a.vr === !0, u.profile = a.profile ?? null, u.remember = !0, u.grantAt = Uo(a), u.relays = a.relays ?? [], u.more = s ? [] : a.more ?? [], {
        restored: !0,
        everydayPublicKey: u.signer.getPublicKey(),
        ...a.deviceGrant ? { deviceGrant: a.deviceGrant, identity: a.deviceGrant.pubkey } : {},
        ...a.vr ? { vr: !0 } : {},
        until: a.until,
        ...a.name ? { name: a.name } : {},
        ...a.profile ? { profile: a.profile } : {},
        check: vi(Date.now() / 1e3, Uo(a), a.checkedAt ?? 0),
        ...s ? { family: s } : {},
        ...u.memberOf ? { memberOf: u.memberOf } : {},
        ...u.more.length ? { more: ce(u.more) } : {},
        ...a.permissions ? { permissions: a.permissions } : {}
      };
    }
    // Count a signature against the site, where reloading the page can't lose the count.
    // One signature for the site, counted before it is made (keptCounts.ts). For a site let sign for this visit only,
    // nothing is written: its permission ends with the page.
    case "signerCount": {
      if (A(), !u.signerOnly) throw new Error("Only a signer-only session is counted for a site.");
      const { site: n, what: r } = t, s = Object.hasOwn(Go, r) ? Go[r] : null;
      if (!s || u.site && u.site !== n) throw new Error("refused");
      const a = await _d(n), i = u.family && ie(n, u.family) ? u.family : n, c = r === "pass" && (u.visitor || u.guest);
      return { answer: await Sd(`${c ? "visitor-pass" : r}:${i}`, c ? Ym : s, a, a) };
    }
    // Signing out of a site that was allowed as one of a family signs out of the family: otherwise its next page
    // load would take the family's grant up again, and the sign-out would not have happened (SF6).
    case "signerForget": {
      const n = t.site;
      await Tt(w, n);
      const r = t.family, s = r && V(r) && ie(n, r) ? await j(w, r, Date.now() / 1e3) : null, a = s && u.everydayPrivateKey && _(s.everydayPrivateKey) === _(u.everydayPrivateKey), i = u.family ?? u.memberOf ?? (a ? r : null);
      if (i && ie(n, i) && await Tt(w, i), await w.delete(Wo + n).catch(() => {
      }), await w.delete(Gs + n).catch(() => {
      }), !u.visitor && !u.guest) for (const c of ["save", "follow", "seal", "unwrap", "reach", "score", "achieve", ...Object.keys(Go)])
        za.delete(`${Qr}${c}:${n}`), await w.delete(`${Qr}${c}:${n}`).catch(() => {
        });
      return {};
    }
    // The receipts BitLogin's own page handed a site's signer (docs/paying.md): the person's, for that site's own
    // listings. Kept beside the site's grant, so a page loaded again still knows what its visitor holds (owner,
    // 2026-11-21). They are signed notes and no secret; each is checked again where it is used. A signer-only
    // session only, and only for the site its hand-off was sealed for.
    case "signerHold":
    case "signerHeld": {
      const { signer: n } = A();
      if (!u.signerOnly) throw new Error("Only a site's signer holds receipts for it.");
      const r = Ie(t.site);
      if (!r) throw new Error("That is not a site.");
      if (u.app && u.app.site !== r || u.site && u.site !== r) throw new Error("That is another site's.");
      const s = n.getPublicKey();
      if (e === "signerHold") {
        const a = t.receipts, i = (Array.isArray(a) ? a.slice(0, gi) : []).filter((c) => !!c && typeof c == "object" && c.kind === 30078 && typeof c.content == "string" && c.content.length <= 8e3 && C(c));
        return await w.set(Wo + r, JSON.stringify({ pubkey: s, receipts: i })), {};
      }
      try {
        const a = JSON.parse(await w.get(Wo + r) ?? "null");
        return { receipts: a?.pubkey === s && Array.isArray(a.receipts) ? a.receipts.slice(0, gi) : [] };
      } catch {
        return { receipts: [] };
      }
    }
    // ---- A headset signed in from a phone (docs/pair-a-headset.md). The headset's side, in its signer frame: a
    // one-time key made here, an offer naming the code by hash, and the phone's notes heard. What arrives is the same
    // sealed hand-off an Allow sends, opened once and taken up as one.
    case "pairBegin": {
      Ai();
      const n = t, r = Ie(n.site);
      if (!r) throw new Error("That is not a site.");
      return qe?.cancel(), qe = await Kc({ relayUrls: K, site: r, device: typeof n.device == "string" ? n.device.slice(0, 48) : "a device" }), { code: qe.code, expires: qe.expires };
    }
    case "pairPoll": {
      if (!qe) return { status: "ended" };
      const n = qe.state();
      if (n.status !== "paired" || !n.opened) return { status: n.status, ...n.number !== void 0 ? { number: n.number } : {} };
      qe = null;
      const r = n.opened;
      return ee(), u.signer = new B(r.key), u.everydayPrivateKey = r.key, u.signerOnly = !0, u.app = null, u.site = r.site, await Sn(), u.profile = r.profile, u.remember = r.remember, u.grantAt = r.at, u.relays = r.relays, u.family = r.family, u.more = [], u.device = r.device ?? null, {
        status: "paired",
        everydayPublicKey: u.signer.getPublicKey(),
        ...r.site ? { site: r.site } : {},
        ...r.profile ? { profile: r.profile } : {},
        ...r.remember ? { remember: !0 } : {},
        ...r.family ? { family: r.family } : {}
      };
    }
    case "pairCancel":
      return qe?.cancel(), qe = null, {};
    // Way 1 (docs/pair-a-headset.md): BitLogin's own /headset/ page, top-level in the headset's 2D browser, where the
    // world can't draw. It offers the code for the world's signer, named by that signer's one-time hand-off key, and
    // keeps what the phone sends sealed, as it came: only that signer can open it. No session is needed or touched.
    // Not on the list a handed-over session may ask: no signer frame offers a code.
    case "headsetBegin": {
      const n = t;
      if (n.create === !0 && !ar) throw new Error("That isn't offered yet.");
      let r;
      if (n.scanned !== void 0) {
        if (!ke(D())) throw new Error("That is done at BitLogin's own address.");
        if (n.create === !0) throw new Error("An account is made from a typed code only.");
        const l = Zf(n.scanned);
        if (!l) throw new Error("That isn't a BitLogin code.");
        r = { phoneKey: l.phoneKey, secret: l.secret };
      }
      const s = Ie(n.site);
      if (!s) throw new Error("That is not a site.");
      let a;
      if (n.account !== void 0) {
        if (!ke(D())) throw new Error("That is done at BitLogin's own address.");
        if (u.signerOnly || u.deviceGrant) throw new Error("That is done at BitLogin's own address.");
        if (!ge || n.account !== _(ge)) throw new Error("That is not this page's key.");
        if (n.create === !0) throw new Error("That isn't offered with an account made on the phone.");
        a = { key: n.account, page: D() };
      }
      if (n.to === void 0 && !(a && s === D())) throw new Error("That is not a signer's key.");
      if (n.to !== void 0 && (typeof n.to != "string" || !/^[0-9a-f]{64}$/u.test(n.to))) throw new Error("That is not a signer's key.");
      ve?.cancel();
      const i = n.wants === void 0 ? null : qt(n.wants), c = i && Gt(s, i) ? i : void 0;
      return ve = await Kc({ relayUrls: K, site: s, device: typeof n.device == "string" ? n.device.slice(0, 48) : "a device", ...typeof n.to == "string" ? { to: n.to } : {}, ...n.create === !0 ? { create: !0 } : {}, ...c && typeof n.to == "string" ? { wants: c } : {}, ...a ? { account: a } : {}, ...r ? { qr: r } : {} }), { code: ve.code, expires: ve.expires };
    }
    case "headsetPoll": {
      if (!ve) return { status: "ended" };
      const n = ve.state();
      return n.status === "paired" && (Fo = ve, ve = null), { status: n.status, ...n.number !== void 0 ? { number: n.number } : {}, ...n.sealed ? { sealed: n.sealed } : {}, ...n.account ? { account: n.account } : {}, ...n.phone ? { phone: n.phone } : {} };
    }
    // Way 1, after the hand-off: whether the world took the grant, told to the phone that sent it, so the phone says
    // "Signed in on the headset" rather than "Sent." (2026-12-07). Once; the key is wiped after.
    case "headsetTell": {
      const n = Fo;
      return Fo = null, n && await n.tell(t.signedIn === !0), {};
    }
    // The guest's phrase, sealed by the world's signer to the phone that typed this page's number: passed on, unread.
    case "headsetSend": {
      const n = t.sealed;
      if (!ve || !n || typeof n.senderPublicKey != "string" || !/^[0-9a-f]{64}$/u.test(n.senderPublicKey) || typeof n.payload != "string" || n.payload.length > 4e3) throw new Error("Nothing to send.");
      return await ve.send(JSON.stringify({ phrase: { senderPublicKey: n.senderPublicKey, payload: n.payload } })), {};
    }
    // In a world's signer frame, signed in as its family's guest: that guest's phrase, sealed to a phone's throwaway
    // key with a key made for this alone. Asked by BitLogin's own headset page through the signer, never by a world.
    // Carrying a guest from BitPortal's old address to its new one (embedded/carry.ts, docs/site-family.md). The site is
    // the signer page's, which the browser vouches for; only the exact addresses there are answered.
    case "carryReady": {
      const n = String(t.site ?? "");
      if (!pi.includes(n)) throw he("address");
      if (u.signer || await ne(w, hn) || await w.get("bitlogin:session:v1") !== void 0 || await j(w, n, Date.now() / 1e3) || await j(w, hn, Date.now() / 1e3)) throw he("taken");
      return { to: await or(w, Date.now() / 1e3) };
    }
    case "carrySeal": {
      const n = t, r = String(n.site ?? "");
      if (!Yy.includes(r)) throw he("address");
      if (typeof n.to != "string" || !/^[0-9a-f]{64}$/u.test(n.to)) throw he("box");
      const s = await ne(w, tf);
      if (!s) throw he("none");
      try {
        if (!await ym(w, Date.now() / 1e3)) throw he("slow");
        const a = se();
        try {
          const i = new B(a.slice());
          return { sealed: { senderPublicKey: i.getPublicKey(), payload: i.nip44Encrypt(n.to, JSON.stringify({ phrase: s.phrase })) } };
        } finally {
          b(a);
        }
      } finally {
        b(s.key);
      }
    }
    case "carryOpen": {
      const n = t, r = String(n.site ?? "");
      if (!pi.includes(r)) throw he("address");
      const s = wi(n.sealed), a = await sr(w, Date.now() / 1e3);
      if (!a) throw he("expired");
      try {
        if (!s) throw he("box");
        if (u.signer || await ne(w, hn) || await w.get("bitlogin:session:v1") !== void 0 || await j(w, r, Date.now() / 1e3) || await j(w, hn, Date.now() / 1e3)) throw he("taken");
        let i;
        try {
          i = JSON.parse(new B(a.slice()).nip44Decrypt(s.senderPublicKey, s.payload)).phrase;
        } catch {
          throw he("box");
        }
        if (typeof i != "string") throw he("box");
        return { pubkey: await Sr(w, hn, i).catch(() => Promise.reject(he("box"))) };
      } finally {
        b(a);
      }
    }
    // BitLogin's own sign-in window, opened by a world whose visitor is its family's guest (2026-12-10, docs/guest-accounts.md
    // G6a): a one-time key for the world's BitLogin frame to seal the guest's phrase to, then the phrase opened and kept
    // as a phone keeps a headset's, for the sign-up here ("fromPaired"). Only at BitLogin's own sign-in addresses.
    case "windowGuestReady": {
      if (!ke(D())) throw new Error("That is done at BitLogin's own address.");
      return { to: await wm(w, Date.now() / 1e3) };
    }
    case "windowGuestOpen": {
      if (!ke(D())) throw new Error("That is done at BitLogin's own address.");
      const n = wi(t.sealed), r = await pm(w, Date.now() / 1e3);
      if (!r) throw new Error("That took too long. Press it again.");
      try {
        if (!n) throw new Error("The guest account didn't arrive.");
        let s;
        try {
          s = JSON.parse(new B(r.slice()).nip44Decrypt(n.senderPublicKey, n.payload)).phrase;
        } catch {
          throw new Error("The guest account didn't arrive.");
        }
        if (typeof s != "string") throw new Error("The guest account didn't arrive.");
        return { pubkey: await _c(w, s, Date.now() / 1e3) };
      } finally {
        b(r);
      }
    }
    case "guestSeal": {
      const n = t.to;
      if (!u.signerOnly || !u.guest || typeof n != "string" || !/^[0-9a-f]{64}$/u.test(n)) throw new Error("No guest account is signed in here.");
      const r = await ne(w, u.guest);
      if (!r || _(r.key) !== u.signer?.getPublicKey()) throw new Error("No guest account is signed in here.");
      const s = se();
      try {
        const a = new B(s.slice());
        return { sealed: { senderPublicKey: a.getPublicKey(), payload: a.nip44Encrypt(n, JSON.stringify({ phrase: r.phrase })) } };
      } finally {
        b(s), b(r.key);
      }
    }
    // On the phone: the number the person typed from the headset's own page. Right, and the headset's guest arrives,
    // sealed to this pairing's throwaway key; it is kept sealed in this browser for the sign-up, and no page reads it.
    case "pairPick": {
      const n = t, r = L?.offers.get(String(n.offer ?? ""));
      if (!ar) throw new Error("That isn't offered yet.");
      if (!L || !r || !r.create || !r.to) throw new Error("That headset isn't asking for an account.");
      if (!Number.isSafeInteger(n.number) || L.picked) throw new Error("Not the number the headset shows.");
      const s = await L.phone.pick(r, n.number);
      if (!s)
        throw L = null, new Error("Not the number the headset shows.");
      return L.picked = { offer: r.id, pubkey: await _c(w, s, Date.now() / 1e3) }, {};
    }
    case "headsetCancel":
      return ve?.cancel(), ve = null, {};
    // The phone's side, at BitLogin's own /pair, signed in: find the offer by its code, the number to match, and the
    // answer: the hand-off an Allow would send that site, sealed to the headset's one-time key, with a device id.
    case "pairFind": {
      L?.phone.stop(), L = { phone: Rc({ relayUrls: K }), offers: /* @__PURE__ */ new Map(), numbers: /* @__PURE__ */ new Map() };
      const n = await L.phone.find(String(t.code ?? ""));
      for (const r of n) L.offers.set(r.id, r);
      return { offers: n };
    }
    // The phone shows the code (docs/phone-shows-the-code.md Q1, Q3): a QR for this phone's own address, and what
    // answered it. One device answering is found as a typed code's offer is, and goes on the same way: its number
    // (four digits, Q4), the question, the answer. Two or more are all refused, and told so.
    case "pairQrShow":
      return L?.phone.stop(), L = { phone: Rc({ relayUrls: K }), offers: /* @__PURE__ */ new Map(), numbers: /* @__PURE__ */ new Map() }, L.phone.qrShow(D());
    case "pairQrPoll": {
      if (!L) return { status: "expired" };
      const { phone: n, offers: r } = L, s = n.qrPoll();
      if (s.status === "found" && s.offers?.[0])
        return r.set(s.offers[0].id, s.offers[0]), { status: "found", offers: s.offers };
      if (s.status === "two") {
        L = null;
        for (const a of s.offers ?? []) await n.end(a).catch(() => {
        });
        n.stop();
      }
      return { status: s.status };
    }
    case "pairFound":
    case "pairEnd": {
      const n = L?.offers.get(String(t.offer ?? ""));
      if (!L || !n) throw new Error("That headset isn't being paired here.");
      if (e === "pairEnd")
        return await L.phone.end(n), L = null, {};
      const r = L.numbers.get(n.id);
      if (r !== void 0) return { number: r };
      const s = await L.phone.found(n);
      return L.numbers.set(n.id, s), { number: s };
    }
    case "pairAnswer": {
      const { everydayPrivateKey: n } = A();
      if (u.signerOnly) throw new Error("A headset is signed in from BitLogin's own page only.");
      const r = t, s = L?.offers.get(String(r.offer ?? ""));
      if (!L || !s) throw new Error("That headset isn't being paired here.");
      if (!s.to && !s.account && Ai(), s.account && (!s.page || !ke(s.page))) {
        const { phone: g } = L;
        throw L = null, await g.end(s).catch(() => {
        }), new Error("That isn't BitLogin's own page, so nothing was sent.");
      }
      const a = !u.deviceGrant && u.accountId && u.recoveryPublicKey && u.activeCredentialEvent && u.activeRecoveryEvent;
      if (s.account && !s.to && !a) throw new Error("Sign in to BitLogin on this phone with your password first.");
      if (s.create && (L.picked?.offer !== s.id || L.picked.pubkey !== u.signer?.getPublicKey())) throw new Error("That headset is waiting for the account made from its guest.");
      const i = L.numbers.get(s.id);
      if (i === void 0 || r.number !== i) {
        const { phone: g } = L;
        throw L = null, await g.end(s).catch(() => {
        }), new Error("Not the number the headset shows.");
      }
      if (r.family !== void 0 && (typeof r.family != "string" || !V(r.family) || !ie(s.site, r.family) || !De(r.family))) throw new Error("Not that site's family.");
      const c = we(le(16)), l = se();
      let d = !1;
      const y = r.vr === !0;
      if (y && !ar) throw new Error("VR way isn't offered yet.");
      const f = Ic && !y ? se() : null;
      let p = null;
      if (f) {
        const g = typeof r.family == "string" ? r.family : null, v = g ? De(g) : Xo(s.site) !== null, m = R ? 86400 : v ? vh : 7 * 86400;
        p = u.signer.signEvent(hh({ device: _(f), origin: g ?? s.site, expires: Math.floor(Date.now() / 1e3) + m, label: s.device }));
      }
      try {
        const g = s.wants && s.to && !f ? { site: s.site, permissions: s.wants } : void 0, v = s.account && s.page && a ? Tm(
          {
            everydayPrivateKey: n,
            accountId: u.accountId,
            recoveryPublicKey: u.recoveryPublicKey,
            activeCredentialEvent: u.activeCredentialEvent,
            activeRecoveryEvent: u.activeRecoveryEvent,
            connectionVaultRoot: u.connectionVaultRoot,
            ...u.vaultKnown ? { vaultEnabled: u.connectionVaultRoot !== null } : {},
            everydayKeyDerived: u.everydayKeyDerived
          },
          s.account,
          s.page,
          Date.now() / 1e3
        ) : void 0;
        if (d = !!v, !s.to)
          await L.phone.answer(s, null, v);
        else {
          const m = cc(f ?? n, s.to ?? s.key, l, g, {
            site: s.site,
            ...u.profile ? { profile: u.profile } : {},
            remember: !0,
            ...typeof r.family == "string" ? { family: r.family } : {},
            ...R ? { visitOnly: !0 } : {},
            at: Date.now() / 1e3,
            relays: u.relays,
            device: c,
            ...p ? { deviceGrant: p } : {},
            ...y ? { vr: !0 } : {}
          });
          await L.phone.answer(s, m, v);
        }
      } finally {
        b(l);
      }
      ir = { phone: L.phone, offer: s }, L = null;
      const h = f ? _(f) : null;
      return f && b(f), { device: c, ...h ? { deviceKey: h } : {}, ...s.account ? { account: d } : {} };
    }
    // Way 1 on the phone, after "Sent.": what the headset said of it. true: the world took it; false: it didn't; null:
    // no word within the wait (the headset page closed, or its relays went quiet).
    case "pairOutcome": {
      const n = ir;
      if (!n) return { signedIn: null };
      const r = await n.phone.outcome(n.offer);
      return ir === n && (ir = null), { signedIn: r };
    }
    // VR way's notice on the phone: the account tells itself, sealed and wrapped, on its own DM relays, that a payment
    // was made in VR here. The amount is the frame's own reading; the site is the session's. No relays named: no notice.
    case "vrNotice": {
      const n = t;
      if (typeof n.shown == "string" && n.shown.length > 0 && n.shown.length <= 200 && n.paid === void 0) return { sent: await It({ shown: n.shown }) };
      if (!Number.isSafeInteger(n.paid) || n.paid <= 0) throw new Error("refused");
      return { sent: await It({ paid: n.paid }) };
    }
    // Whether a profile or relay list a world proposes would be signed in VR: asked before it is put to the person,
    // so a no comes before the press. The same floor is held again where it is signed (`signEvent`).
    case "vrProposeCheck": {
      if (A(), !u.signerOnly || !u.vr || !u.site) throw new Error(J);
      const n = Pi(t.event, u.site, Date.now() / 1e3);
      if (!n || n.kind === 5) throw new Error(J);
      return await Jc(n), {};
    }
    // A deletion in VR. Only notes this worker fetched from the person's relays and found to be theirs, of a kind a
    // world may post, and posted through this world or its family. Built and signed here: nothing a world wrote is in
    // it but the reason. One note not found, or not that, and nothing is deleted.
    case "vrDelete": {
      const { signer: n } = A();
      if (!u.signerOnly || !u.vr || !u.site) throw new Error(J);
      const r = t, s = Array.isArray(r.ids) ? [...new Set(r.ids.filter((h) => typeof h == "string" && /^[0-9a-f]{64}$/u.test(h)))] : [];
      if (!Array.isArray(r.ids) || s.length !== r.ids.length || s.length === 0 || s.length > uh) throw new Error(J);
      const a = n.getPublicKey(), i = [.../* @__PURE__ */ new Set([...u.relays, ...K, ...G])].slice(0, 12);
      if (i.length === 0) throw new Error("Your relays couldn't be asked just now, so nothing was deleted. Try again.");
      const c = $(i);
      let l = [];
      try {
        l = (await c.queryQuorum({ ids: s, limit: s.length * 2 }, 5e3)).outcomes.flatMap((h) => h.events);
      } finally {
        c.closeAll();
      }
      const d = u.family ?? u.guest ?? null, y = s.map((h) => l.find((g) => g.id === h && dh(g, { me: a, site: u.site, family: d })) ?? null);
      if (y.some((h) => !h)) throw new Error(`Only notes you posted through this world can be deleted from here. ${J}`);
      const f = y.map(yh);
      if (r.dry === !0) return { lines: f };
      const p = n.signEvent(fh(y, r.reason, u.site, Date.now() / 1e3));
      return It({ deleted: s.length }).catch(() => 0), { lines: f, event: p };
    }
    // "Payments made in VR", on BitLogin's own pages: read from the wallet's own history, where a payment made in VR
    // names its site inside the encrypted line. Not the notice: that may never have arrived.
    // The apps the person signed in to with the widget inside them (TB11.2): for /sites/, on BitLogin's own page. Each
    // with when it was first signed in at, and when it was last taken back, if it was.
    case "signedInList": {
      const { signer: n } = A();
      if (u.signerOnly) throw new Error("This is listed on BitLogin's own page.");
      const r = n.getPublicKey(), s = Date.now() / 1e3, a = $([.../* @__PURE__ */ new Set([...H(u.relays), ...K])].slice(0, 12));
      let i;
      try {
        i = (await a.queryQuorum({ kinds: [pt], authors: [r], "#d": [Ut, hr], limit: 4 }, 5e3)).outcomes.flatMap((g) => g.events);
      } finally {
        a.closeAll();
      }
      const c = il(i, r, Ut, s);
      let l = null;
      try {
        l = c ? rs(JSON.parse(n.nip44Decrypt(r, c.content))) : null;
      } catch {
        l = null;
      }
      const d = Zn(i, r, s), y = await Yo(r, d ? cr(n, d.content) : null, s), f = await xc(r), p = y ? es(y, f, s) : f, h = (g) => {
        const v = p.sites.find((m) => m.site === g)?.before ?? 0;
        return Math.max(v, p.allBefore);
      };
      return { apps: (l?.apps ?? []).map((g) => ({ ...g, ...h(g.site) >= g.at ? { takenBackAt: h(g.site) } : {} })) };
    }
    case "vrPayments": {
      const { signer: n } = A();
      if (u.signerOnly) throw new Error("This is listed on BitLogin's own page.");
      const r = n.getPublicKey(), s = $([.../* @__PURE__ */ new Set([...u.relays, ...K, ...G])].slice(0, 12));
      try {
        const a = await s.queryQuorum({ kinds: [Mr], authors: [r], limit: 200 }, 5e3), i = /* @__PURE__ */ new Set(), c = [];
        for (const l of a.outcomes.flatMap((d) => d.events)) {
          if (l.kind !== Mr || l.pubkey !== r || i.has(l.id) || !C(l)) continue;
          i.add(l.id);
          let d = null;
          try {
            d = Hy(n.nip44Decrypt(r, l.content));
          } catch {
            d = null;
          }
          d?.vr && d.direction === "out" && c.push({ sats: d.amount, site: d.vr, at: l.created_at });
        }
        return { payments: c.sort((l, d) => d.at - l.at).slice(0, 50) };
      } finally {
        s.closeAll();
      }
    }
    // VR way turned off in the world itself (the safe direction, so a press in VR may do it): at once, and kept.
    case "vrOff": {
      if (A(), !u.signerOnly || !u.vr) return {};
      u.vr = !1;
      const n = u.family ?? u.site, r = n ? await j(w, n, Date.now() / 1e3) : null;
      if (r?.vr) {
        const { vr: s, ...a } = r;
        await Oe(w, a, Date.now() / 1e3);
      }
      return {};
    }
    // Allow in VR (docs/vr-way.md): a world of a family whose code is ours, signed in by the family's grant the phone
    // pairing made with the VR way chosen, let do more than the family's set at the person's press on BitLogin's card.
    // No key is handed over: the site's own grant is written beside the family's, with the same key, exactly the parts
    // the card showed added, as the window's "Allow, and let it…" writes it. Never money (VS3a): `more` names none.
    case "vrAllowMore": {
      const { everydayPrivateKey: n } = A();
      if (u.guest) {
        const y = u.guest;
        if (!u.signerOnly || !u.site || u.app || u.deviceGrant || !Ro(y) || !ie(u.site, y)) throw new Error(J);
        const f = ce(t.more), p = await ne(w, y), h = p ? _(p.key) === _(n) : !1;
        if (p && b(p.key), !f.length || !h) throw new Error(J);
        const g = Date.now() / 1e3, v = _(n), m = ce([...await Hc(u.site, v, g), ...u.more, ...f]);
        return await w.set(Gs + u.site, JSON.stringify({ v: 1, pubkey: v, more: m, until: Lt(g, m) })), u.more = m, { more: m };
      }
      const r = u.family ?? u.memberOf;
      if (!u.signerOnly || !u.vr || !u.site || !r || u.app || u.deviceGrant) throw new Error(J);
      if (!Ro(r) || !ie(u.site, r)) throw new Error(J);
      const s = ce(t.more);
      if (!s.length) throw new Error(J);
      const a = Date.now() / 1e3, i = await j(w, r, a);
      if (!i || !i.vr || _(i.everydayPrivateKey) !== _(n)) throw new Error(J);
      const c = await j(w, u.site, a);
      if (c?.permissions || c && _(c.everydayPrivateKey) !== _(n)) throw new Error(J);
      const l = ce([...c?.more ?? [], ...u.more, ...s]);
      if (!await Oe(
        w,
        {
          site: u.site,
          everydayPrivateKey: n,
          // Never past the family's, and a site let read private messages for seven days at most.
          until: Math.min(i.until, Lt(a, l)),
          ...i.name ? { name: i.name } : {},
          ...u.profile ? { profile: u.profile } : {},
          at: Math.floor(a),
          ...u.relays.length ? { relays: u.relays } : {},
          signed: [],
          more: l,
          memberOf: r,
          ...u.device ? { device: u.device } : {},
          vr: !0
        },
        a
      )) throw new Error(J);
      return u.more = l, It({ allowed: s, as: i.name ?? "" }).catch(() => 0), { more: l };
    }
    // Allow in VR for an application's own client (docs/vr-way.md): its set, as its page declared it, at the press on
    // BitLogin's card. As the window writes an application allowed with its family (SF5a): its own grant at its own
    // address, with its set and the family named, the family's grant left as it is. Same key; nothing handed over.
    // Never a guest's, never a set that touches money (VS3a), never one this address may not hold.
    case "vrAllowApp": {
      const { everydayPrivateKey: n } = A(), r = u.family;
      if (!u.signerOnly || !u.vr || !u.site || !r || u.app || u.deviceGrant || u.guest) throw new Error(J);
      if (!Ro(r) || !ie(u.site, r)) throw new Error(J);
      const s = qt(t.permissions);
      if (!s || !Gt(u.site, s) || Ef(s)) throw new Error(J);
      const a = Date.now() / 1e3, i = await j(w, r, a);
      if (!i || !i.vr || _(i.everydayPrivateKey) !== _(n)) throw new Error(J);
      const c = await j(w, u.site, a);
      if (c && _(c.everydayPrivateKey) !== _(n)) throw new Error(J);
      if (!await Oe(
        w,
        {
          site: u.site,
          everydayPrivateKey: n,
          until: Math.min(i.until, Lt(a)),
          ...i.name ? { name: i.name } : {},
          ...u.profile ? { profile: u.profile } : {},
          at: Math.floor(a),
          ...u.relays.length ? { relays: u.relays } : {},
          signed: [],
          memberOf: r,
          ...u.device ? { device: u.device } : {},
          permissions: s,
          signedSensitive: []
        },
        a
      )) throw new Error(J);
      return It({ app: Xo(u.site) ?? "", as: i.name ?? "" }).catch(() => 0), { kept: !0 };
    }
    // Way 2, on the phone: sign a headset's own key out, on the account's public list of devices signed out (kind
    // 37312), joined onto the newest list found. Worlds read it, and so does the headset's own signer.
    case "devicesOut": {
      const { signer: n } = A();
      if (u.signerOnly) throw new Error("A headset is signed out from BitLogin's own page only.");
      const r = String(t.deviceKey ?? "");
      if (!/^[0-9a-f]{64}$/u.test(r)) throw new Error("That is not a device's key.");
      const s = n.getPublicKey(), a = $([.../* @__PURE__ */ new Set([...G, ...K])].slice(0, 8));
      let i;
      try {
        i = Ge((await a.queryQuorum({ kinds: [Ve], authors: [s], limit: 2 }, 4e3)).outcomes.flatMap((d) => d.events), s);
      } finally {
        a.closeAll();
      }
      const c = [.../* @__PURE__ */ new Set([...i, ...K])].slice(0, 16), l = $(c);
      try {
        const d = await l.queryQuorum({ kinds: [tr], authors: [s], "#d": [Ni], limit: 2 }, 5e3);
        if (d.respondedCount === 0) return { ok: !1, accepted: 0, of: c.length };
        const y = d.outcomes.flatMap((v) => v.events).filter((v) => v.kind === tr && v.pubkey === s).sort((v, m) => m.created_at - v.created_at)[0], f = Math.floor(Date.now() / 1e3), p = n.signEvent({ ...oh(y ? To(y, s) : [], [{ device: r, before: f }]), created_at: Math.max(f, (y?.created_at ?? 0) + 1) }), g = (await l.publishAll(p, 6e3)).filter((v) => v.result.ok).length;
        return { ok: g >= Math.min(2, c.length), accepted: g, of: c.length };
      } finally {
        l.closeAll();
      }
    }
    case "handoffAccept": {
      if (!ge) throw new Error("No hand-off was begun here.");
      const n = ge;
      ge = null;
      let r;
      try {
        r = Nu(t, n);
      } finally {
        b(n);
      }
      const s = u.guest, a = s ? await ne(w, s).catch(() => null) : null;
      return s && a && _(a.key) === _(r.key) && await Bo(w, s), ee(), u.signer = new B(r.key), u.everydayPrivateKey = r.key, u.signerOnly = !0, u.app = r.app, u.site = r.site, await Sn(), u.profile = r.profile, u.remember = r.remember, u.grantAt = r.at, u.relays = r.relays, u.family = r.app ? null : r.family, u.memberOf = r.app ? r.family : null, u.device = r.device ?? null, u.deviceGrant = r.deviceGrant ?? null, u.vr = r.vr === !0, u.more = r.deviceGrant ? [] : r.more, {
        everydayPublicKey: u.signer.getPublicKey(),
        ...r.deviceGrant ? { deviceGrant: r.deviceGrant, identity: r.deviceGrant.pubkey } : {},
        ...r.vr ? { vr: !0 } : {},
        ...r.app ? { app: r.app } : {},
        ...r.site ? { site: r.site } : {},
        ...r.profile ? { profile: r.profile } : {},
        ...r.remember ? { remember: !0 } : {},
        ...r.family ? { family: r.family } : {},
        ...r.more.length ? { more: r.more } : {}
      };
    }
    // The whole account, from a phone (docs/phone-shows-the-code.md W5): opened with this page's one-time key, only for
    // this page's own address, at one of BitLogin's sign-in addresses, and kept as a password sign-in here is. Anyone
    // already signed in here stays so: the account is kept beside them. A device whose lock is shut is not opened
    // past: its PIN opens it first.
    case "accountAccept": {
      if (!ke(D())) throw new Error("That is done at BitLogin's own address.");
      if (u.signerOnly || u.deviceGrant) throw new Error("That is done at BitLogin's own address.");
      const n = yr(t.sealed);
      if (!ge || !n) throw new Error("No sign-in was begun here.");
      const r = ge;
      ge = null;
      let s;
      try {
        s = new B(r.slice()).nip44Decrypt(n.senderPublicKey, n.payload);
      } catch {
        throw new Error("That sign-in wasn't for this page.");
      } finally {
        b(r);
      }
      const a = Nm(s, D()), i = _(a.everydayPrivateKey);
      if (await Te(w) && !R)
        return b(a.everydayPrivateKey), a.connectionVaultRoot && b(a.connectionVaultRoot), { session: "locked" };
      if (u.signer || await ze(w) !== "none") {
        if (u.signer?.getPublicKey() === i)
          return b(a.everydayPrivateKey), a.connectionVaultRoot && b(a.connectionVaultRoot), { session: "here", everydayPublicKey: i, accountId: a.accountId, everydayKeyDerived: a.everydayKeyDerived === !0 };
        try {
          await Wt(
            w,
            {
              everydayPrivateKey: a.everydayPrivateKey,
              accountId: a.accountId,
              recoveryPublicKey: a.recoveryPublicKey,
              activeCredentialEvent: a.activeCredentialEvent,
              activeRecoveryEvent: a.activeRecoveryEvent,
              ...a.connectionVaultRoot ? { connectionVaultRoot: a.connectionVaultRoot } : {},
              ...typeof a.vaultEnabled == "boolean" ? { vaultEnabled: a.vaultEnabled } : {},
              everydayKeyDerived: a.everydayKeyDerived === !0
            },
            R,
            X(i)
          );
          const l = gs(await te(w), i, Date.now() / 1e3);
          for (const d of l.dropped) await Ne(w, X(d));
          await Ce(w, l.list);
        } finally {
          b(a.everydayPrivateKey), a.connectionVaultRoot && b(a.connectionVaultRoot);
        }
        const c = await wn(X(i)).catch(() => null);
        return c?.restored && c.everydayPublicKey === i ? (await Ke(), { session: "kept", everydayPublicKey: i, accountId: a.accountId, everydayKeyDerived: a.everydayKeyDerived === !0 }) : { session: "beside", everydayPublicKey: i, accountId: a.accountId, everydayKeyDerived: a.everydayKeyDerived === !0 };
      }
      return ee(), u.signer = new B(a.everydayPrivateKey.slice()), u.everydayPrivateKey = a.everydayPrivateKey, u.accountId = a.accountId, u.recoveryPublicKey = a.recoveryPublicKey, u.activeCredentialEvent = a.activeCredentialEvent, u.activeRecoveryEvent = a.activeRecoveryEvent, u.connectionVaultRoot = a.connectionVaultRoot ?? null, u.vaultKnown = typeof a.vaultEnabled == "boolean", u.everydayKeyDerived = a.everydayKeyDerived === !0, u.signerOnly = !1, await Ke(), { session: "kept", everydayPublicKey: i, accountId: a.accountId, everydayKeyDerived: a.everydayKeyDerived === !0 };
    }
    // ---- Who someone is, to a world they allowed (§SW16).
    // A full session, at the sign-in address: the person's own profile, asked of relays and believed only as
    // far as its signature goes. It is sealed into the next hand-off. A session that arrived by a hand-off
    // never asks a relay anything: this action is not on its list.
    case "loadProfile": {
      const { signer: n } = A(), r = n.getPublicKey(), s = t.profile !== !1, a = [.../* @__PURE__ */ new Set([...G, ...K])].slice(0, 8);
      if (a.length === 0) return {};
      const i = $(a);
      try {
        const [c, l] = await Promise.all([
          s ? i.queryQuorum({ kinds: [0], authors: [r], limit: 2 }, 4e3) : Promise.resolve(null),
          i.queryQuorum({ kinds: [Ve], authors: [r], limit: 2 }, 4e3)
        ]);
        if (u.signer !== n) return {};
        u.profile = c ? Ci(c.outcomes.flatMap((y) => y.events), r) : null, u.relays = Ge(l.outcomes.flatMap((y) => y.events), r);
        const d = u.profile;
        d && !u.signerOnly && await Qa.run("profile", async () => {
          u.signer === n && await Ce(w, Zi(await te(w), r, d));
        });
      } finally {
        i.closeAll();
      }
      return { ...u.profile ? { profile: u.profile } : {}, relays: u.relays };
    }
    // ---- Taking a site back (docs/take-back.md) ----
    // At the sign-in address, with a full session: publish the record that says a site, or every site, is taken
    // back as of now. It carries everything an earlier record said, from the relays and from this browser's own
    // copy, so a record built here can never give a site back.
    case "takeBack": {
      const { signer: n } = A(), r = t, s = n.getPublicKey(), a = Date.now() / 1e3, i = r.all === !0 ? { all: !0 } : typeof r.device == "string" ? { device: r.device } : { site: String(r.site ?? ""), ...r.vr === !0 ? { vr: !0 } : {} }, c = $([.../* @__PURE__ */ new Set([...G, ...K])].slice(0, 8));
      let l;
      try {
        l = Ge((await c.queryQuorum({ kinds: [Ve], authors: [s], limit: 2 }, 4e3)).outcomes.flatMap((f) => f.events), s);
      } finally {
        c.closeAll();
      }
      const d = [.../* @__PURE__ */ new Set([...l, ...K])].slice(0, 16), y = $(d);
      try {
        const f = await y.queryQuorum({ kinds: [pt], authors: [s], "#d": [hr], limit: 2 }, 5e3);
        if (f.respondedCount === 0) return { ok: !1, accepted: 0, of: d.length };
        const p = Zn(f.outcomes.flatMap((k) => k.events), s, a), h = p ? cr(n, p.content) : null, g = await xc(s), v = jy(es(h ?? ts, g, a), i, a), m = n.signEvent({
          kind: pt,
          // Later than the one it replaces, whatever the two clocks say.
          created_at: Math.max(Math.floor(a), (p?.created_at ?? 0) + 1),
          tags: [["d", hr]],
          content: n.nip44Encrypt(s, ns(v))
        }), E = Z(await y.publishAll(m, 6e3)), S = E >= Math.min(2, d.length);
        return S && await w.set(md + s, ns(v)).catch(() => {
        }), { ok: S, accepted: E, of: d.length };
      } finally {
        y.closeAll();
      }
    }
    // In the embedded signer, for a kept grant: ask the user's relays whether this site was taken back. Asked on
    // every load, and hourly while a page stays open. It can end the grant or leave it be, and nothing else.
    // While a signer frame's page is visible (2026-12-04, the owner: "Yes to all"): listen on its grant's relays (their
    // own write relays, at most 4; BitLogin's own where the grant knows none) for a new take-back record by the
    // account. On one, check afresh, at most once in ten seconds, and where that ends the grant tell the page. What a
    // relay sends is only a nudge: the check fetches, verifies and opens the record itself.
    case "signerWatch": {
      Ho();
      const n = t.on === !0, r = t.widget === !0, { signer: s } = A();
      if (!n) return {};
      let a = "", i = "signerCheck", c;
      if (r) {
        if (!qs()) return {};
        a = D(), i = "widgetCheck", c = (H(u.relays).length ? H(u.relays) : K).slice(0, fn.relays);
      } else {
        if (!u.signerOnly || !u.site || u.deviceGrant) return {};
        a = u.family ?? u.site;
        const g = await j(w, a, Date.now() / 1e3);
        if (!g) return {};
        c = (H(g.relays).length ? H(g.relays) : K).slice(0, fn.relays);
      }
      const l = s.getPublicKey(), d = u.signer;
      let y = 0, f;
      const p = () => {
        clearTimeout(f), f = setTimeout(async () => {
          if (y = Date.now(), u.signer !== d) return Ho();
          (await Vs(i, { site: a, fresh: !0 }).catch(() => ({ state: "ok" }))).state === "ended" && (Ho(), it({ notify: "taken-back" }));
        }, Math.max(500, y + fn.checkEverySec * 1e3 - Date.now()));
      }, h = Zy(l, Math.floor(Date.now() / 1e3) - fn.skewSec);
      Nn = { closers: [], wait: () => clearTimeout(f) };
      for (const g of c) {
        const v = new an(g, { connectTimeoutMs: Xa }), m = Nn;
        v.subscribeLive(h, (E) => {
          E.kind === pt && E.pubkey === l && p();
        }).then((E) => {
          if (Nn !== m) return E.close(), void v.close();
          m.closers.push(() => (E.close(), v.close()));
        }).catch(() => v.close());
      }
      return {};
    }
    case "signerCheck": {
      const { signer: n } = A();
      if (!u.signerOnly || !u.site) return { state: "ok" };
      const r = u.family ?? u.site, s = Date.now() / 1e3, a = await j(w, r, s);
      if (!a) return { state: "ok" };
      const i = n.getPublicKey(), c = Uo(a), l = vi(s, c, a.checkedAt ?? 0), d = t.fresh === !0;
      if (l === "fresh" && !d) return { state: "ok" };
      if (a.deviceGrant) {
        const m = a.deviceGrant.pubkey, E = $([.../* @__PURE__ */ new Set([...H(a.relays), ...K])].slice(0, 12));
        let S;
        try {
          S = await E.queryQuorum({ kinds: [tr], authors: [m], "#d": [Ni], limit: 2 }, 5e3);
        } finally {
          E.closeAll();
        }
        if (u.signer !== n) return { state: "ok" };
        const k = S.outcomes.flatMap((O) => O.events).filter((O) => To(O, m).length || O.kind === tr).sort((O, N) => N.created_at - O.created_at)[0];
        return k && lh(To(k, m), i, c) ? (await Tt(w, r), ee(), { state: "ended" }) : S.respondedCount === 0 ? { state: l === "overdue" ? "stale" : "ok" } : (await Oe(w, { ...a, checkedAt: Math.floor(s) }, s), { state: "ok" });
      }
      const y = await jc(i, [.../* @__PURE__ */ new Set([...H(a.relays), ...K])].slice(0, 12), d);
      if (!y) return { state: l === "overdue" ? "stale" : "ok" };
      if (u.signer !== n) return { state: "ok" };
      const f = Zn(y.records, i, s), p = f ? cr(n, f.content) : null, h = await Yo(i, p, s);
      if (h && mf(h, r, c, a.device))
        return await Tt(w, r), ee(), { state: "ended" };
      if (h && a.vr && bf(h, r, c)) {
        u.vr = !1;
        const { vr: m, ...E } = a;
        return await Oe(w, { ...E, checkedAt: y.at }, s), { state: "vr-off" };
      }
      if (!kf({
        asked: y.asked,
        answered: y.answered,
        seenAt: a.seenAt ?? 0,
        newestAt: f ? f.created_at : null,
        readable: p !== null
      })) return { state: l === "overdue" ? "stale" : "ok" };
      const v = Ge(y.lists, i);
      return await Oe(
        w,
        {
          ...a,
          checkedAt: y.at,
          seenAt: Math.max(a.seenAt ?? 0, p && f ? f.created_at : 0),
          ...v.length ? { relays: v } : {}
        },
        s
      ), v.length && (u.relays = v), { state: "ok" };
    }
    // The widget inside an application (2026-12-09, docs/take-back.md TB11): its own full session, at the address it is
    // on, checked against the take-back record as a signer's grant is, by TB3's rule and TB5's clocks. Ended, the
    // session is signed out here, as its own Sign out does. Stale (three days with no check that learned anything):
    // said, and the widget asks the person to sign in again.
    case "widgetCheck": {
      const { signer: n } = A();
      if (!qs()) return { state: "ok" };
      const r = D(), s = n.getPublicKey(), a = Date.now() / 1e3;
      let i = Gy(await w.get(mn(s)).catch(() => {
      }));
      i || (i = { at: Vy, checkedAt: Math.floor(a) - fn.checkEverySec, seenAt: 0 }, await w.set(mn(s), Zo(i)).catch(() => {
      }));
      const c = Wy(a, i), l = t.fresh === !0;
      if (c === "fresh" && !l) return { state: "ok" };
      const d = await jc(s, [.../* @__PURE__ */ new Set([...H(u.relays), ...K])].slice(0, 12), l);
      if (u.signer !== n || !d) return { state: "ok" };
      const y = Zn(d.records, s, a), f = y ? cr(n, y.content) : null, p = await Yo(s, f, a), h = Jy({ site: r, check: i, due: c, round: d, known: p, newestAt: y ? y.created_at : null, readable: f !== null });
      return h.state !== "ok" ? (await w.delete(mn(s)).catch(() => {
      }), await Vs("logout", {}), { state: h.state }) : (h.check && await w.set(mn(s), Zo(h.check)).catch(() => {
      }), { state: "ok" });
    }
    // A room pass (NSWP kind 27300) for the site this session serves, and for no other. The site, the time, how
    // long it lasts and the profile are all this worker's own: what is asked for is a session public key. For an
    // application only where the set the user read already signs the pass's kind (passAllowed); for a guest, said.
    case "roomPass": {
      const { signer: n } = A();
      if (!u.signerOnly || !vf(u.app ? u.app.permissions : null) || !u.site) throw new Error("refused");
      const r = kh({
        session: t.session,
        site: u.site,
        identity: n.getPublicKey(),
        nowSeconds: Date.now() / 1e3,
        profile: u.profile,
        guest: !!u.guest
      });
      if (!r) throw new Error("refused");
      return n.signEvent(r);
    }
    // ---- What a world keeps for its visitor (NSWP-12; embedded/saves.ts). The world is never taken from what is
    // asked: it is the site this session serves, as the browser gave it to the signer's page.
    case "worldSave": {
      const { signer: n, everydayPrivateKey: r, site: s } = me(), a = t, i = vt(r, n.getPublicKey());
      try {
        const c = Fy({ conversationKey: i, world: s, slot: a.slot, data: a.data, nowSeconds: Date.now() / 1e3 });
        if (!c || !await fe("save", s, qy)) throw new Error("refused");
        return n.signEvent(c);
      } finally {
        b(i);
      }
    }
    case "worldFind": {
      const { signer: n, everydayPrivateKey: r, site: s } = me(), a = vt(r, n.getPublicKey());
      try {
        const i = By(a, s, t.slot);
        if (!i) throw new Error("refused");
        return { d: i };
      } finally {
        b(a);
      }
    }
    case "worldOpen": {
      const { signer: n, everydayPrivateKey: r, site: s } = me(), a = t.event;
      if (!C(a)) throw new Error("refused");
      const i = vt(r, n.getPublicKey());
      try {
        const c = $y(a, { conversationKey: i, pubkey: n.getPublicKey(), world: s });
        if (!c) throw new Error("refused");
        return c;
      } finally {
        b(i);
      }
    }
    // ---- Following from inside a world (NSWP-14; embedded/follows.ts). Only for a world the user let do this, by
    // name, in the window. The world hands over their newest follow list and one change; what is signed is that
    // list with that change and nothing else. A follow list replaces the last, so before a world's word is
    // believed this worker looks at the user's own relays itself: a world that is behind, or that says there is
    // no list where one merely couldn't be reached, is refused.
    case "worldFollow": {
      const { signer: n, site: r } = me();
      if (!u.more.includes("follows")) throw new Error("refused");
      const s = t, a = n.getPublicKey(), i = s.list === null ? null : hi(s.list, a);
      if (s.list !== null && !i) throw new Error("refused");
      const c = Vm + a;
      let l = 0;
      try {
        const g = Number(await w.get(c));
        Number.isSafeInteger(g) && g > 0 && (l = g);
      } catch {
      }
      const d = [.../* @__PURE__ */ new Set([...H(u.relays), ...G, ...K])].slice(0, 8);
      let y = 0, f = 0;
      if (d.length) {
        const g = $(d);
        try {
          const v = await g.queryQuorum({ kinds: [yn], authors: [a], limit: 2 }, 3500);
          y = v.respondedCount;
          for (const m of v.outcomes.flatMap((E) => E.events))
            m.created_at > f && hi(m, a) && (f = m.created_at);
        } catch {
        } finally {
          g.closeAll();
        }
      }
      if (u.signer !== n || !u.more.includes("follows")) throw new Error("refused");
      if (l = Math.max(l, f), l && await w.set(c, String(l)).catch(() => {
      }), !xy(i, { answered: y, newestAt: f })) throw new Error("refused");
      const p = Uy({ list: i, ...s.add !== void 0 ? { add: s.add } : {}, ...s.remove !== void 0 ? { remove: s.remove } : {}, pubkey: a, nowSeconds: Date.now() / 1e3, seen: l });
      if (!p || !await fe("follow", r, gf)) throw new Error("refused");
      const h = n.signEvent(p);
      return await w.set(c, String(Math.max(l, h.created_at))).catch(() => {
      }), h;
    }
    // ---- One thing a world offers, put in its visitor's bag (docs/bag-add.md; embedded/bag.ts). For a guest,
    // unasked; for an account, only for a world the user let do this, by name, in the window. The world names one
    // item. The bag it is put in is this worker's own finding: the newest of what the person's relays hold, what
    // this signer last signed or found, and what the world handed over, each believed only by its signature. A bag
    // replaces the last, so nothing is signed unless enough relays answered. Never a removal, never a reorder.
    case "worldBagAdd": {
      const { signer: n, site: r } = me(), s = () => u.signer === n && (!!u.guest || u.more.includes("items"));
      if (!s()) throw new Error("refused");
      const a = t, i = (W) => ({ why: W }), c = Ty(a.item);
      if (!c) return i("item");
      const [, l, d] = c.split(":");
      if (!await fe("bag-look", r, hf, !1)) return i("slow");
      const y = n.getPublicKey(), f = H(u.relays), p = [.../* @__PURE__ */ new Set([...f, ...G, ...K])].slice(0, 12);
      if (p.length === 0) return i("unread");
      const h = (Array.isArray(a.hints) ? a.hints : []).filter((W) => typeof W == "string" && W.length <= Ao.hintChars), g = be(D()), v = [.../* @__PURE__ */ new Set([...H(h, Ao.hints), ...g ? h.filter((W) => /^ws:\/\/127\.0\.0\.1:\d{1,5}$/u.test(W)) : []])].filter((W) => !p.includes(W)).slice(0, Ao.hints);
      let m = null, E = !1, S = null;
      const k = $(p), O = v.length ? $(v) : null;
      try {
        const [W, Pe, Ae] = await Promise.all([
          k.queryQuorum({ kinds: [Cy], authors: [y], "#d": [Ny], limit: 2 }, 4e3),
          k.queryQuorum({ kinds: [di], authors: [l], "#d": [d], limit: 2 }, 4e3),
          O ? O.queryQuorum({ kinds: [di], authors: [l], "#d": [d], limit: 2 }, 4e3).catch(() => null) : null
        ]);
        E = My(W.outcomes, f), m = yi(W.outcomes.flatMap((ye) => ye.events), y), S = Iy([...Pe.outcomes, ...Ae?.outcomes ?? []].flatMap((ye) => ye.events), c);
      } catch {
      } finally {
        k.closeAll(), O?.closeAll();
      }
      if (!s()) throw new Error("refused");
      if (!E) return i("unread");
      if (!S || u.guest && wf(S)) return i("item");
      const N = Wm + y;
      let I = null;
      try {
        I = JSON.parse(await w.get(N) ?? "null");
      } catch {
      }
      const x = yi([m, I, a.bag], y);
      x && x !== Dy(I, y) && await w.set(N, JSON.stringify(x)).catch(() => {
      });
      const q = Ly(x, c, Date.now() / 1e3);
      if (!q) return i("item");
      if ("had" in q) return { event: x, had: !0 };
      if ("full" in q) return i("full");
      const M = Jm + r;
      let U = fi(null, Date.now());
      try {
        U = fi(JSON.parse(await w.get(M) ?? "[]"), Date.now());
      } catch {
      }
      if (!U.ok || !await fe("bag-add", r, pf)) return i("slow");
      await w.set(M, JSON.stringify([...U.times, Date.now()])).catch(() => {
      });
      const oe = n.signEvent(q.next);
      return await w.set(N, JSON.stringify(oe)).catch(() => {
      }), { event: oe };
    }
    // ---- A score on one of a world's boards (NSWP-15; embedded/scores.ts). For any world its visitor allowed: it
    // is less than a note. The world names its coordinate, a board and a number; the note and the mark that says
    // which site asked are this worker's own.
    case "worldScore": {
      const { signer: n, site: r } = me(), s = t, a = Oy({ world: s.world, board: s.board, score: s.score, title: s.title, format: s.format, origin: r, nowSeconds: Date.now() / 1e3 });
      if (!a || !await fe("score", r, ff)) throw new Error("refused");
      return n.signEvent(a);
    }
    // ---- An achievement held in a world (NSWP-16; embedded/achievements.ts). As a score: for any world its visitor
    // allowed, built here from three plain fields, and marked with the site this session serves.
    case "worldAchieve": {
      const { signer: n, site: r } = me(), s = t, a = Ry({ world: s.world, id: s.achievement, title: s.title, origin: r, nowSeconds: Date.now() / 1e3 });
      if (!a || !await fe("achieve", r, yf)) throw new Error("refused");
      return n.signEvent(a);
    }
    // ---- Private messages from inside a world (NSWP-14; embedded/messages.ts). Only for a world the user let do
    // this, by name, in the window. The world names a reader and the words, or hands over a wrap; it is never given
    // a key, and nothing else is encrypted or decrypted for it.
    case "worldSeal": {
      const { signer: n, site: r } = me();
      if (!u.more.includes("messages")) throw new Error("refused");
      const s = t, a = Ky(n, { to: s.to, text: s.text, nowSeconds: Date.now() / 1e3 });
      if (!a || !await fe("seal", r, df)) throw new Error("refused");
      return a;
    }
    case "worldUnwrap": {
      const { signer: n, site: r } = me();
      if (!u.more.includes("messages")) throw new Error("refused");
      if (!await fe("unwrap", r, uf, !1)) throw new Error("refused");
      const s = Ay(n, t.event);
      if (!s) throw new Error("refused");
      return { message: s };
    }
    case "worldReach": {
      const { signer: n, site: r } = me();
      if (!u.more.includes("messages")) throw new Error("refused");
      const s = Py(t.relays, Date.now() / 1e3);
      if (!s || !await fe("reach", r, lf)) throw new Error("refused");
      return n.signEvent(s);
    }
    // A relay that asked Messages to sign in (docs/message-relay-sign-in.md MR1): for a world given Messages, never a
    // guest, built whole here, the relay exactly as asked, and counted.
    case "messagesAuth": {
      const { signer: n, site: r } = me();
      if (!u.more.includes("messages") || u.guest) throw new Error("refused");
      const s = _y(t, Date.now() / 1e3);
      if (!s || !await fe("messages-auth", r, cf)) throw new Error("refused");
      return n.signEvent(s);
    }
    // ---- Your sessions relay (docs/sessions-relay.md). For a world served from the relay's own address only: the
    // setting is the account's, read from the vault relays (again before each sign-in), and an application's set is
    // refused, as requireWorld refuses it.
    case "sessionsAuth":
    case "sessionsSeal":
    case "sessionsOpen": {
      const { signer: n, site: r } = me(), s = await jm(n, e === "sessionsAuth");
      if (!s.on || Yg(s.relay) !== r) throw new Error("refused");
      if (e === "sessionsAuth") {
        const a = zg(s.relay, t, Date.now() / 1e3);
        if (!a || !await fe("sessions-auth", r, Wg)) throw new Error("refused");
        return n.signEvent(a);
      }
      if (e === "sessionsSeal") {
        const a = t, i = ev(n, xs, { to: a.to, text: a.text, ...a.replyTo !== void 0 ? { replyTo: a.replyTo } : {}, nowSeconds: Date.now() / 1e3 });
        if (!i || !await fe("sessions-seal", r, Jg)) throw new Error("refused");
        return i;
      }
      if (!await fe("sessions-open", r, jg, !1)) throw new Error("refused");
      return tv(n, xs, t.event);
    }
    case "sessionsRelayLoad":
    case "sessionsRelaySave": {
      const { signer: n } = A();
      if (u.signerOnly) throw new Error("This is set on BitLogin's own page.");
      Ye();
      const r = Ze([...K].slice(0, 9));
      try {
        const s = { signer: n, store: w, relays: r };
        return e === "sessionsRelayLoad" ? await xu(s) : await rv(s, t ?? {});
      } finally {
        r.closeAll();
      }
    }
    // ---- What an approved application may ask beyond signing (§SW9.5). Refused without a permission set.
    case "appEncrypt": {
      const { signer: n } = A(), r = Vo(), s = t, a = n.getPublicKey(), i = r.permissions.sign.some((c) => Ey.includes(c));
      if (!Sy(r.permissions, a, s.peerPublicKey) && !(i && /^[0-9a-f]{64}$/u.test(String(s.peerPublicKey))))
        throw new Error("refused");
      if (typeof s.text != "string" || s.text.length > 1e5) throw new Error("refused");
      return { text: s.scheme === "nip04" ? n.nip04Encrypt(s.peerPublicKey, s.text) : n.nip44Encrypt(s.peerPublicKey, s.text) };
    }
    case "appDecrypt": {
      const { signer: n } = A(), r = Vo(), s = t;
      if (!ky(r.permissions, s.peerPublicKey) || typeof s.text != "string") throw new Error("refused");
      return { text: s.scheme === "nip04" ? n.nip04Decrypt(s.peerPublicKey, s.text) : n.nip44Decrypt(s.peerPublicKey, s.text) };
    }
    case "appDecryptEvent": {
      const { signer: n } = A(), r = Vo(), s = t.event;
      if (!C(s)) throw new Error("refused");
      const a = by(r.permissions, n.getPublicKey(), s), i = s.kind === 4 || /\?iv=[A-Za-z0-9+/=]+$/u.test(s.content);
      for (const c of a)
        try {
          return { text: i ? n.nip04Decrypt(c, s.content) : n.nip44Decrypt(c, s.content) };
        } catch {
        }
      throw new Error("refused");
    }
    case "nip46Connect": {
      const r = Cw(t.uri), s = new qi({
        clientSecretKey: se(),
        pointer: r,
        onAuthUrl: Vc
      });
      try {
        await s.connect();
        const a = await s.getUserPublicKey();
        return Wc(s, a), ur(), { userPubkey: a };
      } catch (a) {
        throw s.close(), a;
      }
    }
    case "nip46NostrconnectStart": {
      const n = t, r = K.filter((c) => c !== Ds).slice(0, 2);
      ur();
      const s = se(), a = we(le(16));
      return We = { clientSecretKey: s, relayUrls: r, secret: a, abort: new AbortController() }, { uri: Mw({
        clientPubkey: _(s),
        relayUrls: r,
        secret: a,
        name: n.appName?.trim() || "BitLogin",
        perms: ["sign_event", "nip44_encrypt", "nip44_decrypt", "nip04_encrypt", "nip04_decrypt"]
      }) };
    }
    case "nip46NostrconnectAwait": {
      const n = We;
      if (!n) throw new Error("No signer-connection attempt is in progress.");
      let r;
      try {
        ({ signerPubkey: r } = await Dw({
          clientSecretKey: n.clientSecretKey,
          relayUrls: n.relayUrls,
          secret: n.secret,
          timeoutMs: 18e4,
          signal: n.abort.signal
        }));
      } catch (a) {
        throw We === n && ur(), a;
      }
      if (We !== n) throw new Error("This signer-connection attempt was superseded.");
      We = null;
      const s = new qi({
        clientSecretKey: n.clientSecretKey,
        pointer: { signerPubkey: r, relayUrls: n.relayUrls },
        onAuthUrl: Vc
      });
      try {
        const a = await s.getUserPublicKey();
        return Wc(s, a), { userPubkey: a };
      } catch (a) {
        throw s.close(), a;
      }
    }
    case "nip46SignEvent": {
      const n = t;
      return vn().client.signEvent({
        kind: n.kind,
        content: n.content,
        tags: n.tags ?? [],
        created_at: n.created_at ?? Math.floor(Date.now() / 1e3)
      });
    }
    case "nip46Nip44Encrypt": {
      const n = t;
      return { ciphertext: await vn().client.nip44Encrypt(n.peerPublicKey, n.plaintext) };
    }
    case "nip46Nip44Decrypt": {
      const n = t;
      return { plaintext: await vn().client.nip44Decrypt(n.peerPublicKey, n.payload) };
    }
    case "nip46Nip04Encrypt": {
      const n = t;
      return { ciphertext: await vn().client.nip04Encrypt(n.peerPublicKey, n.plaintext) };
    }
    case "nip46Nip04Decrypt": {
      const n = t;
      return { plaintext: await vn().client.nip04Decrypt(n.peerPublicKey, n.payload) };
    }
    case "nip46Disconnect": {
      const n = mt;
      return mt = null, ur(), n && Kd(n.client), {};
    }
    case "configure": {
      Ar();
      const n = t;
      return Yr = !!n.vaultRelayUrls?.length, Is = !!n.discoveryRelayUrls?.length, n.vaultRelayUrls?.length && (K = n.vaultRelayUrls), n.discoveryRelayUrls?.length && (G = n.discoveryRelayUrls), n.deviceKeys === !0 && be(D()) && (Ic = !0), n.quietCopies === !0 && be(D()) && (vd = !0), n.vrWay === !0 && be(D()) && (ar = !0), n.ownPage === !0 && be(D()) && (Od = !0), typeof n.keepOnlyMs == "number" && n.keepOnlyMs > 0 && n.keepOnlyMs < bd && be(D()) && (kd = n.keepOnlyMs), Dc(mr(await Il(w))), (!Yr || !Is) && kw(w).then(Dc, () => {
      }), {};
    }
    case "register": {
      const n = t, r = n.fromGuest !== void 0 && !n.importKey && V(n.fromGuest) && De(n.fromGuest) ? n.fromGuest : null;
      if (n.fromGuest !== void 0 && !r) throw new Error("That is not a guest account kept here.");
      const s = r ? await ne(w, r) : null;
      if (r && !s) throw new Error("No guest account is kept here to secure.");
      const a = n.fromPaired === !0 && !n.importKey && !r ? await lm(w, Date.now() / 1e3) : null;
      if (n.fromPaired === !0 && !a) throw new Error("The headset's account isn't waiting here any more. Start again on the headset.");
      const i = n.importKey ? await up({ nsecOrHex: n.importKey, loginName: n.loginName, password: n.password, vaultRelayUrls: K }) : await Ql({ loginName: n.loginName, password: n.password, vaultRelayUrls: K, ...s ? { recoveryPhrase: s.phrase } : a ? { recoveryPhrase: a } : {} });
      if (a && await um(w), r) {
        const c = Date.now() / 1e3;
        await Oe(w, { site: r, everydayPrivateKey: i.everydayPrivateKey, until: Lt(c), at: Math.floor(c), signed: [] }, c), await Bo(w, r);
      }
      return ee(), u.signer = new B(i.everydayPrivateKey), u.everydayPrivateKey = i.everydayPrivateKey, u.accountId = i.accountId, u.recoveryPublicKey = i.recoveryPublicKey, u.activeCredentialEvent = i.credentialEvent, u.activeRecoveryEvent = i.recoveryEvent, u.everydayKeyDerived = i.everydayKeyDerived, Us(i.connectionVaultRoot, i.vaultSudoKey), await Ke(), await Fs(), {
        recoveryPhrase: i.recoveryPhrase,
        everydayPublicKey: i.everydayPublicKey,
        recoveryPublicKey: i.recoveryPublicKey,
        accountId: i.accountId,
        imported: i.imported,
        everydayKeyDerived: i.everydayKeyDerived,
        credentialEventId: i.credentialEvent.id,
        recoveryEventId: i.recoveryEvent.id
      };
    }
    case "previewImportKey": {
      const r = zl(t.nsecOrHex), s = _(r), a = { everydayPublicKey: s, npub: Kn(s) };
      return r.fill(0), a;
    }
    case "login": {
      const n = t, r = await dp({
        loginName: n.loginName,
        password: n.password,
        vaultRelayUrls: K,
        store: w,
        acknowledgeRollback: n.acknowledgeRollback
      });
      return ee(), u.signer = new B(r.everydayPrivateKey), u.everydayPrivateKey = r.everydayPrivateKey, u.accountId = r.accountId, u.recoveryPublicKey = r.recoveryPublicKey, u.activeCredentialEvent = r.credentialEvent, u.activeRecoveryEvent = r.recoveryCapsuleEvent, u.everydayKeyDerived = r.everydayKeyDerived, Us(r.connectionVaultRoot, r.vaultSudoKey), await Ke(), await Fs(), !r.rollbackWarning && !r.relayDisagreementWarning && ht().then(async ({ used: s, notTo: a, sure: i }) => {
        i && await jl({ relayUrls: bt(s, a), credentialEvent: r.credentialEvent, recoveryEvent: r.recoveryCapsuleEvent });
      }).catch(() => {
      }), {
        everydayPublicKey: r.everydayPublicKey,
        accountId: r.accountId,
        generation: r.generation,
        everydayKeyDerived: r.everydayKeyDerived,
        rollbackWarning: r.rollbackWarning,
        relayDisagreementWarning: r.relayDisagreementWarning
      };
    }
    case "recover": {
      const n = t, r = await yp({
        phrase: n.phrase,
        vaultRelayUrls: K,
        discoveryRelayUrls: G,
        offlineRecoveryCapsuleEvents: n.offlineExportFile?.recovery_capsule_events
      });
      return Bc(r);
    }
    case "previewPhraseRebuild": {
      const r = await fp({ phrase: t.phrase, vaultRelayUrls: K, discoveryRelayUrls: G });
      return { ...r, npub: Kn(r.everydayPublicKey) };
    }
    case "rebuildFromPhrase": {
      const r = await hp({ phrase: t.phrase, vaultRelayUrls: K, discoveryRelayUrls: G });
      return Bc(r);
    }
    case "completeRecovery": {
      const n = t;
      if (!u.pendingRecovery) throw new Error("No recovery is in progress in this session.");
      const r = await wp({
        recovered: u.pendingRecovery,
        newLoginName: n.newLoginName,
        newPassword: n.newPassword,
        vaultRelayUrls: K,
        ...u.signer ? { notWrittenTo: (await ht()).notTo } : {},
        store: w
      });
      return u.activeCredentialEvent = r.credentialEvent, u.activeRecoveryEvent = r.refreshedRecoveryEvent, u.pendingRecovery.recoveryPrivateKey.fill(0), u.pendingRecovery = null, await Ke(), {
        locatorPublicKey: r.locatorPublicKey,
        credentialEventId: r.credentialEvent.id,
        refreshedRecoveryEventId: r.refreshedRecoveryEvent.id
      };
    }
    case "changePassword": {
      const n = t, r = await ht(), s = await pp({
        loginName: n.loginName,
        oldPassword: n.oldPassword,
        newPassword: n.newPassword,
        // The person's own relays too: the old password's copy there is ended like the others, also on one they stopped
        // using. The new one there is an extra: a new device doesn't look there, so it never makes up the two needed.
        vaultRelayUrls: [.../* @__PURE__ */ new Set([...K, ...r.choices.added])],
        uncounted: Do(K, r.choices.added),
        alsoEndedAt: r.choices.left,
        notWrittenTo: r.notTo,
        // The login name is typed by hand where it isn't known: it must open this account and no other.
        ...u.everydayPrivateKey ? { expectPublicKey: _(u.everydayPrivateKey) } : {},
        store: w,
        acknowledgeRollback: n.acknowledgeRollback
      });
      return u.activeCredentialEvent = s.newCredentialEvent, u.recoveryPublicKey = s.recoveryPublicKey, u.activeRecoveryEvent = s.recoveryCapsuleEvent, await Ke(), {
        newLocatorPublicKey: s.newLocatorPublicKey,
        newGeneration: s.newGeneration,
        tombstoneAcknowledgedCount: s.tombstoneAcknowledgedCount,
        deletionAcknowledgedCount: s.deletionAcknowledgedCount
      };
    }
    case "publishProfileAndRelayLists": {
      const n = t, { everydayPrivateKey: r } = A();
      return Vw({
        everydayPrivateKey: r,
        name: n.name,
        about: n.about,
        picture: n.picture,
        generalRelays: n.generalRelays,
        dmRelays: n.dmRelays,
        discoveryRelays: G
      });
    }
    case "getPublicKey": {
      const { signer: n } = A();
      return { publicKey: n.getPublicKey() };
    }
    case "previewBacklogImport":
    case "postBacklogImport": {
      if (u.signerOnly || u.deviceGrant || u.guest || !jd(D())) throw new Error("refused");
      const { signer: n } = A();
      return e === "previewBacklogImport" ? Pg(n, t) : await Ag(n, t);
    }
    case "signBacklog": {
      if (u.signerOnly || u.deviceGrant || u.guest || !ke(D())) throw new Error("refused");
      return Sg(A().signer, t);
    }
    case "signEvent": {
      const { signer: n } = A(), r = t;
      if (u.signerOnly) {
        if (u.app) {
          const a = of(u.app.permissions, r, u.app.site, Date.now() / 1e3);
          if (!a) throw new Error("refused");
          return n.signEvent(a);
        }
        if (u.guest) {
          const a = u.site ? sf(r, u.site, Date.now() / 1e3) : null;
          if (!a) throw new Error("refused");
          return n.signEvent(a);
        }
        const s = u.vr && u.site ? Pi(r, u.site, Date.now() / 1e3) : null;
        if (s) {
          if (s.kind === 5) throw new Error("refused");
          await Jc(s);
          const a = n.signEvent(s);
          return It({ changed: s.kind === 0 ? "profile" : "relays" }).catch(() => 0), a;
        }
        if (af(r.kind) !== "ordinary") throw new Error("refused");
      }
      return n.signEvent({ kind: r.kind, tags: r.tags, content: r.content, created_at: r.created_at });
    }
    case "nip44Encrypt": {
      const { signer: n } = A(), r = t;
      return { ciphertext: n.nip44Encrypt(r.peerPublicKey, r.plaintext) };
    }
    case "nip44Decrypt": {
      const { signer: n } = A(), r = t;
      return { plaintext: n.nip44Decrypt(r.peerPublicKey, r.payload) };
    }
    case "nip04Encrypt": {
      const { signer: n } = A(), r = t;
      return { ciphertext: n.nip04Encrypt(r.peerPublicKey, r.plaintext) };
    }
    case "nip04Decrypt": {
      const { signer: n } = A(), r = t;
      return { plaintext: n.nip04Decrypt(r.peerPublicKey, r.payload) };
    }
    case "exportIdentity": {
      const { everydayPrivateKey: n, signer: r } = A();
      return { nsec: my(n), npub: Kn(r.getPublicKey()) };
    }
    case "buildRecoveryExport": {
      if (A(), !u.recoveryPublicKey || !u.activeRecoveryEvent)
        throw new Error("No recovery capsule is known in this session yet.");
      return Zd({
        recoveryPublicKeyHex: u.recoveryPublicKey,
        vaultRelayUrls: K,
        recoveryCapsuleEvents: [u.activeRecoveryEvent],
        relayListEvents: []
      });
    }
    // Your relays (docs/relays.md): the account's copies, where they are and where they aren't. On a person's press.
    case "repairReplicas": {
      const { to: n } = t, { used: r, notTo: s } = await ht(), a = bt(r, s), i = Array.isArray(n) ? a.filter((c) => n.includes(c)) : a;
      return Ls(i.length > 0 ? i : a);
    }
    case "checkReplicaHealth": {
      const { signer: n } = A(), { used: r, choices: s } = await ht(), a = await gd(r);
      ft = { of: n.getPublicKey(), look: a };
      const i = await _a({ signer: n, store: w });
      return {
        ...a,
        advice: Object.fromEntries(a.relays.flatMap(({ relayUrl: c }) => {
          const l = Ip(c, i[c]);
          return l ? [[c, l]] : [];
        })),
        added: Do(K, s.added),
        stopped: s.stopped
      };
    }
    // Stop using, use again, or add: the person's own press, kept with the account.
    case "relaysChange": {
      const { signer: n } = A(), r = t, s = Array.isArray(r.stop) ? r.stop : [];
      if (s.length > 0) {
        if (!ft || ft.of !== n.getPublicKey()) throw new Error("Check your relays first, then choose.");
        const i = Lp(ft.look, s, Do(K, ft.look.relays.map((c) => c.relayUrl)));
        if (i) throw new Error(i);
      }
      const a = Ze([.../* @__PURE__ */ new Set([...H(u.relays), ...K])].slice(0, 16));
      try {
        const { stopped: i, added: c } = await ji({ signer: n, store: w, relays: a }, { stop: s, ...Array.isArray(r.use) ? { use: r.use } : {} });
        return { stopped: i, added: c };
      } finally {
        a.closeAll();
      }
    }
    // A relay of the person's own, tried before it is added: a sealed test record, from a new key as an account's
    // copies are, sent and read back, then asked to be deleted. Only then is it kept in the list.
    case "relaysAdd": {
      const { signer: n } = A(), r = Je(t.url);
      if (!r) throw new Error("That isn't a relay's address. It looks like wss://relay.example.");
      const { used: s, choices: a } = await ht();
      if (s.includes(r)) throw new Error("You use that relay already.");
      if (a.stopped.includes(r)) throw new Error("You stopped using that relay. Press “Use again” beside it.");
      await Dm(r);
      const i = Ze([.../* @__PURE__ */ new Set([...H(u.relays), ...K])].slice(0, 16));
      try {
        const { stopped: c, added: l } = await ji({ signer: n, store: w, relays: i }, { add: [r] });
        return await Ls([r]).catch(() => {
        }), { stopped: c, added: l };
      } finally {
        i.closeAll();
      }
    }
    // The public list of relays (kind 10002), as it is and as the short one would be. Published only by "publicRelaysSave".
    case "publicRelays":
    case "publicRelaysSave": {
      const { signer: n } = A(), r = n.getPublicKey(), s = (ft?.of === r ? ft.look.relays : []).filter((c) => c.credential === "current" && c.recovery === "current").map((c) => c.relayUrl), a = [.../* @__PURE__ */ new Set([...H(u.relays), ...G, ...K])].slice(0, 28), i = $(a);
      try {
        const c = await i.queryQuorum({ kinds: [10002], authors: [r], limit: 2 }, 4e3), l = c.outcomes.flatMap((v) => v.events).filter((v) => v.kind === 10002 && v.pubkey === r && C(v)).sort((v, m) => m.created_at - v.created_at)[0], d = [...ia, ...ca, ...K], y = new Set(d.map(Je)), f = Up(l?.tags ?? [], s, d), p = { id: l?.id ?? "", now: (l?.tags ?? []).filter((v) => v[0] === "r" && v[1]).map((v) => v[1]), short: f?.map((v) => v[1]) ?? null, yours: f?.filter((v) => !y.has(Je(v[1]))).length ?? 0 };
        if (e === "publicRelays") return p;
        if (c.respondedCount === 0 || !l || !f || t.id !== l.id) throw new Error("Your public list couldn't be read, or changed meanwhile. Nothing was changed. Try again.");
        const h = n.signEvent({ kind: 10002, created_at: Math.max(Math.floor(Date.now() / 1e3), l.created_at + 1), tags: [...l.tags.filter((v) => v[0] !== "r"), ...f], content: l.content });
        if (Z(await i.publishAll(h, 6e3)) === 0) throw new Error("No relay took the new list. Nothing was changed. Try again in a moment.");
        return { id: h.id, now: p.short, short: null, yours: 0 };
      } finally {
        i.closeAll();
      }
    }
    case "getSessionStatus":
      return $e() ? { unlocked: !1, signerOnly: !1 } : { unlocked: !!u.signer, everydayPublicKey: u.signer?.getPublicKey(), signerOnly: u.signerOnly };
    // Called once, right after "configure", before the widget renders its welcome
    // screen -- restores whatever persistSession() last cached for this origin, so
    // a page reload doesn't ask for the login name + password again. A missing or
    // corrupt cache is not an error: it just means the widget falls through to its
    // normal welcome screen, exactly like it always has.
    case "restoreSession": {
      if (!R && await ze(w) === "locked") return { restored: !1, locked: !0 };
      const n = await wn();
      return n.restored && Lm().catch(() => {
      }), n;
    }
    // Log out: this account is forgotten on this device. Other accounts kept here stay, and so does the lock
    // they are sealed under; with none left, everything goes as it always did.
    case "logout": {
      Ar();
      const n = u.everydayPrivateKey && !u.signerOnly ? _(u.everydayPrivateKey) : "", r = Er(await te(w), n);
      return n && await Ne(w, X(n)), r.length > 0 && n ? (await Ce(w, r), ee(), await Ne(w), await pn(), {}) : (Le(), await pr(w), await $s(), await Xi(w), await pn(), {});
    }
    // ---- Several accounts on one device (docs/account-switching.md) ----
    // Who is kept here, and which of them is signed in. Public keys and what their own profiles call them.
    case "accountsList": {
      const n = u.everydayPrivateKey && !u.signerOnly ? _(u.everydayPrivateKey) : "";
      return { accounts: (await te(w)).map((r) => ({ ...r, active: r.pubkey === n })) };
    }
    // Switch to a kept account: its own slot is opened, on this device, with no password and no relay. With the
    // lock on and locked, it says so, and nothing changes.
    case "accountsSwitch": {
      if (u.signerOnly) throw new Error("A signer-only session cannot switch accounts.");
      const n = String(t.pubkey ?? ""), r = await te(w);
      if (!r.some((a) => a.pubkey === n)) return { restored: !1 };
      if (!R && await ze(w, X(n)) === "locked") return { restored: !1, locked: !0 };
      const s = await wn(X(n));
      return !s.restored || s.everydayPublicKey !== n ? (ee(), await Ne(w, X(n)), await Ce(w, Er(r, n)), await Ne(w), await pn(), { restored: !1 }) : (await Ke(), s);
    }
    // Make room to sign in as another account: nobody is signed in, and everyone kept stays kept.
    case "accountsAdd": {
      if (u.signerOnly) throw new Error("A signer-only session cannot add accounts.");
      return ee(), await Ne(w), await pn(), {};
    }
    // Forget one kept account that is not the one signed in. (For that one: log out.)
    case "accountsRemove": {
      Ar();
      const n = String(t.pubkey ?? ""), r = u.everydayPrivateKey && !u.signerOnly ? _(u.everydayPrivateKey) : "";
      if (n === r) throw new Error("Log out to remove the account that is signed in.");
      return await Ne(w, X(n)), await Ce(w, Er(await te(w), n)), {};
    }
    // ---- Connection Vault (connection-vault.md §12, reveal mode) ----
    // ---- An ecash wallet kept with the account (docs/ecash.md). A full session only: none of these is on the list a
    // handed-over session may ask, so no embedded signer, and so no site, can read a token.
    // ---- A person's files (docs/files.md). A full session only: none of these is on the list a handed-over
    // session may ask, so no embedded signer, and so no site, can read the index or have a permission note signed.
    // The BitLogin allowance on BitRelay (docs/bitrelay-enroll.md): one of its three calls, made here, to its pinned
    // address only, with a NIP-98 proof signed with the everyday key. Only a BitLogin account at one of BitLogin's own
    // addresses, on a page of its own (never a frame's worker on BitLogin's storage, never a handed-over session: that
    // one is refused before here). The claim says how the key came, from the account itself: "new" where the phrase
    // rebuilds it, "imported" otherwise.
    case "bitrelayCall": {
      const { signer: n } = A();
      Mc();
      const r = t, s = r.path, a = u.everydayKeyDerived ? "new" : "imported", i = s === oi.usage ? "GET" : "POST";
      let c = null;
      if (i === "POST") {
        if (typeof r.body != "string" || !zd(s, r.body)) throw new Error("Not a BitRelay call BitLogin makes.");
        if (s === oi.claim && JSON.parse(r.body).setup !== a) throw new Error("Not how this account's key came.");
        c = we(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(r.body))));
      } else if (r.body !== void 0) throw new Error("Not a BitRelay call BitLogin makes.");
      const l = n.signEvent(Xd(s, i, c, we(le(16)), Date.now() / 1e3)), d = new TextEncoder().encode(JSON.stringify(l));
      let y = "";
      for (const g of d) y += String.fromCharCode(g);
      const f = await fetch(`${Zs}${s}`, {
        method: i,
        headers: { Authorization: `Nostr ${btoa(y)}`, ...i === "POST" ? { "Content-Type": "application/json" } : {} },
        ...i === "POST" ? { body: r.body } : {},
        credentials: "omit",
        cache: "no-store",
        referrerPolicy: "no-referrer",
        // BitRelay's own answer only: a redirect anywhere is an error, never followed.
        redirect: "error",
        signal: AbortSignal.timeout(2e4)
      }), p = (await f.text().catch(() => "")).slice(0, 16384);
      let h = null;
      try {
        h = JSON.parse(p);
      } catch {
        h = null;
      }
      return { status: f.status, body: h, retryAfter: f.headers.get("Retry-After"), setup: a };
    }
    // What this device remembers of the claim, for the account signed in: in the worker's store, beside its session.
    case "bitrelayMemory": {
      A(), Mc();
      const n = Qd(_(u.everydayPrivateKey)), r = t.memory;
      if (r !== void 0) {
        const s = ri(JSON.stringify(r));
        !s.enrolled && !s.offered && !s.pending ? await w.delete(n) : await w.set(n, JSON.stringify(s));
      }
      return ri(await w.get(n));
    }
    case "blossomAuth": {
      const { signer: n } = A();
      return { token: rm(n, t) };
    }
    case "driveLoad":
    case "driveSave":
    case "blossomServers":
    case "blossomSetServers": {
      const { signer: n } = A(), r = n.getPublicKey(), s = [.../* @__PURE__ */ new Set([...G, ...K])].slice(0, 8);
      let a = u.relays;
      if (a.length === 0 && s.length) {
        const c = $(s);
        try {
          a = Ge((await c.queryQuorum({ kinds: [Ve], authors: [r], limit: 2 }, 4e3)).outcomes.flatMap((l) => l.events), r), a.length && (u.relays = a);
        } catch {
          a = [];
        } finally {
          c.closeAll();
        }
      }
      const i = Ze([.../* @__PURE__ */ new Set([...a, ...K, ...e.startsWith("blossom") ? G : []])].slice(0, 16));
      try {
        const c = { signer: n, store: w, relays: i };
        if (e === "driveLoad") return await tm(c);
        if (e === "driveSave") return await nm(c, t);
        const l = async () => {
          const m = await i.queryQuorum({ kinds: [kn], authors: [r], limit: 2 }, 4e3);
          if (m.respondedCount === 0) throw new Error("No relay answered for your server list.");
          const E = m.outcomes.flatMap((S) => S.events).filter((S) => S.kind === kn && S.pubkey === r && C(S)).sort((S, k) => k.created_at - S.created_at)[0];
          return E ? ld(E) : [];
        };
        if (e === "blossomSetServers") {
          const m = [...new Set((t.servers ?? []).map(zs).filter(Boolean))].slice(0, Qs.servers);
          if (m.length === 0) throw new Error("Name at least one file server, by its https address.");
          const E = n.signEvent({ kind: kn, created_at: Math.floor(Date.now() / 1e3), tags: m.map((S) => ["server", S]), content: "" });
          if (Z(await i.publishAll(E, 6e3)) < Math.min(2, i.relayUrls.length)) throw new Error("No relay took your server list. Try again when you are online.");
          return { mine: m };
        }
        if (t.ranked !== !0) return { mine: await l(), ranked: [] };
        const d = Mt(i.relayUrls), [y, f, p] = await Promise.all([
          l(),
          d.queryQuorum({ kinds: [kn], limit: 500 }, 5e3),
          d.queryQuorum({ kinds: [yn], authors: [r], limit: 2 }, 4e3)
        ]).finally(() => d.closeAll()), h = p.outcomes.flatMap((m) => m.events).filter((m) => m.pubkey === r && m.kind === yn && C(m)).sort((m, E) => E.created_at - m.created_at)[0], g = new Set((h?.tags ?? []).filter((m) => m[0] === "p" && typeof m[1] == "string").map((m) => m[1])), v = new Map(f.outcomes.flatMap((m) => m.events).filter((m) => m.pubkey !== r && C(m)).map((m) => [m.id, m]));
        return { mine: y, ranked: om([...v.values()], g) };
      } finally {
        i.closeAll();
      }
    }
    // ---- Paying, and buying (docs/paying.md). A full session at one of BitLogin's own sign-in addresses only: none
    // of these is on the list a handed-over session may ask, so no embedded signer, and so no site, can have a
    // buyer's permission note signed or read what a person bought. The one other asker is a world's signer frame where
    // the person chose BitLogin inside VR at the pairing (VR_BUY_ACTIONS, handoff.ts): BitLogin's own code in that
    // frame runs the purchase, and hands the world only the receipt.
    // Whom a tip is for: the name and the lightning address in that person's own signed profile. Read-only.
    case "payProfile": {
      A(), Ye();
      const n = t.pubkey;
      if (typeof n != "string" || !/^[0-9a-f]{64}$/u.test(n)) throw new Error("That is not an account.");
      const r = [.../* @__PURE__ */ new Set([...u.relays, ...G, ...K])].slice(0, 10);
      if (r.length === 0) return { name: "", picture: "", address: "", answered: !1 };
      const s = Mt(r);
      try {
        const a = await s.queryQuorum({ kinds: [0], authors: [n], limit: 2 }, 3500), i = a.outcomes.flatMap((d) => d.events), c = i.filter((d) => d.kind === 0 && d.pubkey === n && C(d)).sort((d, y) => y.created_at - d.created_at)[0], l = Ci(i, n);
        return { name: l?.name ?? "", picture: l?.picture ?? "", address: c ? vy(c.content, { local: be(D()) }) : "", answered: a.respondedCount > 0 };
      } finally {
        s.closeAll();
      }
    }
    // A listing, by its coordinate, from the relays its service names and the account's own. The page checks it.
    case "payListing": {
      A(), Ye();
      const n = t, r = tl(n.coordinate);
      if (!r) throw new Error("That is not a listing.");
      const s = be(D()), a = (Array.isArray(n.relays) ? n.relays : []).filter((l) => typeof l == "string" && l.length <= 200 && (/^wss:\/\//u.test(l) || s && /^ws:\/\/(localhost|127\.0\.0\.1)[:/]/u.test(l))).slice(0, 6), i = [.../* @__PURE__ */ new Set([...a, ...u.relays, ...G])].slice(0, 12);
      if (i.length === 0) return { event: null, answered: !1 };
      const c = Mt(i);
      try {
        const l = await c.queryQuorum({ kinds: [30078], authors: [ui(r)], "#d": [r.slice(71)], limit: 4 }, 5e3);
        return { event: l.outcomes.flatMap((y) => y.events).filter((y) => y.kind === 30078 && y.pubkey === ui(r) && y.tags.some((f) => f[0] === "d" && f[1] === r.slice(71)) && C(y)).sort((y, f) => f.created_at - y.created_at)[0] ?? null, answered: l.respondedCount > 0 };
      } finally {
        c.closeAll();
      }
    }
    // A buyer's permission note (NIP-98) for one request to a selling service BitLogin knows: this address, this
    // method, this body, once. Kind 27235 is signed here and nowhere else, and never for a site.
    case "unlockAuth": {
      const { signer: n } = A();
      Ye();
      const r = t;
      let s;
      try {
        s = new URL(String(r.url));
      } catch {
        throw new Error("That is not an address.");
      }
      const a = li.some((y) => y.endpoint === s.origin) || be(D()) && be(s.origin);
      if (typeof r.url != "string" || r.url.length > 1e3 || s.toString() !== r.url || s.username || s.password || !a) throw new Error("That is not a service BitLogin buys from.");
      if (r.method !== "GET" && r.method !== "POST") throw new Error("That is not something a selling service is asked.");
      const i = typeof r.payload == "string" && /^[0-9a-f]{64}$/u.test(r.payload) ? r.payload : "";
      if (r.method === "POST" && !i) throw new Error("A permission note names what is sent with it.");
      const c = n.signEvent({ kind: 27235, created_at: Math.floor(Date.now() / 1e3), tags: [["u", r.url], ["method", r.method], ["bitunlock:nonce", crypto.randomUUID()], ...i ? [["payload", i]] : []], content: "" }), l = new TextEncoder().encode(JSON.stringify(c));
      let d = "";
      for (const y of l) d += String.fromCharCode(y);
      return { token: `Nostr ${btoa(d)}` };
    }
    // ---- A world owner's lists (embedded/guests.ts). A full session at one of BitLogin's own sign-in addresses
    // only: the page asks the owner every time, and these build nothing a world wrote but the people. Kind 30078 stays
    // on the never list for every site's `sign` and `propose`.
    // The newest of this account's own lists for a world, as relays hold it: so a world can't hand over an old one.
    case "guestListFind": {
      const { signer: n } = A();
      Ye();
      const r = t;
      if (!ii(r.subject) || r.scope !== "user-allow" && r.scope !== "user-deny") throw new Error("That is not a world's list.");
      const s = n.getPublicKey(), a = $([.../* @__PURE__ */ new Set([...u.relays, ...K, ...G])].slice(0, 12));
      try {
        const i = await a.queryQuorum({ kinds: [30078], authors: [s], "#d": [ci(r.scope, r.subject)], limit: 4 }, 5e3), c = i.outcomes.flatMap((f) => f.events), l = ci(r.scope, r.subject), d = gy(c, { scope: r.scope, subject: r.subject, root: [s] }), y = c.filter((f) => f.pubkey === s && f.kind === 30078 && f.tags.some((p) => p[0] === "d" && p[1] === l) && f.created_at <= Date.now() / 1e3 + 600).sort((f, p) => p.created_at - f.created_at || (f.id < p.id ? -1 : 1));
        return { event: d.ok ? y[0] ?? null : null, answered: i.respondedCount > 0 };
      } finally {
        a.closeAll();
      }
    }
    // Sign this account's list for a world: built here from the world, which list, and who is on it. Nothing else.
    case "guestListSign": {
      const { signer: n } = A();
      Ye();
      const r = t, s = typeof r.replaces == "number" && Number.isSafeInteger(r.replaces) && r.replaces <= Date.now() / 1e3 + 600 ? r.replaces : void 0, a = r.scope === "user-allow" || r.scope === "user-deny" ? py({ scope: r.scope, subject: String(r.subject), people: Array.isArray(r.people) ? r.people : [], createdAt: Math.floor(Date.now() / 1e3), ...s !== void 0 ? { notBefore: s } : {} }) : null;
      if (!a || !ii(r.subject)) throw new Error("That is not a list this account can keep.");
      return { event: n.signEvent(a) };
    }
    // The receipts kept with the account: in this browser first, then on its relays, each sealed to its own key.
    case "paySettingsLoad":
    case "paySettingsSave":
    case "receiptsLoad":
    case "receiptsKeep": {
      const { signer: n } = A();
      Ye();
      const r = e === "paySettingsLoad" && t.unsentOnly === !0, s = r ? await Wu({ signer: n, store: w }) : null;
      if (s) return s;
      const a = n.getPublicKey(), i = [.../* @__PURE__ */ new Set([...G, ...K])].slice(0, 8);
      let c = u.relays;
      if (c.length === 0 && i.length) {
        const y = Mt(i);
        try {
          c = Ge((await y.queryQuorum({ kinds: [Ve], authors: [a], limit: 2 }, 4e3)).outcomes.flatMap((f) => f.events), a), c.length && (u.relays = c);
        } catch {
          c = [];
        } finally {
          y.closeAll();
        }
      }
      const l = [.../* @__PURE__ */ new Set([...c, ...K])].slice(0, 16), d = e === "receiptsLoad" || e === "receiptsKeep" ? Mt(l) : Ze(l);
      try {
        const y = { signer: n, store: w, relays: d };
        return e === "paySettingsLoad" ? await (r ? pv(y) : Ju(y)) : e === "paySettingsSave" ? await gv(y, t) : e === "receiptsLoad" ? await yv(y) : await fv(y, t.receipts);
      } finally {
        d.closeAll();
      }
    }
    // The words of their newest profile note, to show what a proposed one would change. Read-only, and theirs.
    // A look signed once (docs/look-signed-once.md). Both for BitLogin's own page session only: a signer's session
    // (any world's frame) is refused these by the floor above, as it is not on SIGNER_ONLY_ACTIONS.
    case "lookCurrent": {
      const { signer: n } = A();
      if (u.signerOnly) throw new Error("refused");
      const r = n.getPublicKey(), s = [.../* @__PURE__ */ new Set([...u.relays, ...G, ...K])].slice(0, 10);
      if (s.length === 0) return { event: null, answered: !1 };
      const a = $(s);
      try {
        const i = await a.queryQuorum({ kinds: [ai], authors: [r], "#d": [wy], limit: 2 }, 3500);
        return { event: i.outcomes.flatMap((l) => l.events).filter((l) => l.kind === ai && l.pubkey === r && C(l)).sort((l, d) => d.created_at - l.created_at)[0] ?? null, answered: i.respondedCount > 0 };
      } finally {
        a.closeAll();
      }
    }
    case "lookSave": {
      const { signer: n } = A();
      if (u.signerOnly) throw new Error("refused");
      const r = t.event;
      if (!r || !Array.isArray(r.tags) || typeof r.content != "string" || typeof r.kind != "number" || typeof r.created_at != "number") throw new Error("refused");
      const s = { kind: r.kind, tags: r.tags, content: r.content, created_at: Math.floor(r.created_at) };
      if (!hy(s) || Math.abs(s.created_at - Date.now() / 1e3) > 600) throw new Error("refused");
      return qc(n.signEvent(s), n.getPublicKey());
    }
    // An item the person makes (the Forge): theirs, found by its name, so the page can say what a new one replaces.
    case "itemCurrent": {
      const { signer: n } = A();
      if (u.signerOnly) throw new Error("refused");
      const r = String(t.d ?? "");
      if (!/^[a-z0-9][a-z0-9-]{0,63}$/u.test(r)) throw new Error("refused");
      const s = n.getPublicKey(), a = [.../* @__PURE__ */ new Set([...u.relays, ...G, ...K])].slice(0, 10);
      if (a.length === 0) return { event: null, answered: !1 };
      const i = $(a);
      try {
        const c = await i.queryQuorum({ kinds: [lr], authors: [s], "#d": [r], limit: 2 }, 3500);
        return { event: c.outcomes.flatMap((d) => d.events).filter((d) => d.kind === lr && d.pubkey === s && C(d) && d.tags.some((y) => y[0] === "d" && y[1] === r)).sort((d, y) => y.created_at - d.created_at)[0] ?? null, answered: c.respondedCount > 0 };
      } finally {
        i.closeAll();
      }
    }
    case "itemSave": {
      const { signer: n } = A();
      if (u.signerOnly) throw new Error("refused");
      const r = t.event;
      if (!r || !Array.isArray(r.tags) || r.content !== "" || r.kind !== lr || typeof r.created_at != "number") throw new Error("refused");
      const s = r.tags;
      if (!s.every((l) => Array.isArray(l) && l.length > 0 && l.every((d) => typeof d == "string" && d.length <= 400))) throw new Error("refused");
      const a = s, i = a.find((l) => l[0] === "d")?.[1] ?? "";
      if (!/^[a-z0-9][a-z0-9-]{0,63}$/u.test(i) || a.some((l) => l.some((d) => d.startsWith(fy)))) throw new Error("refused");
      const c = { kind: lr, tags: a, content: "", created_at: Math.floor(r.created_at) };
      if (Math.abs(c.created_at - Date.now() / 1e3) > 600) throw new Error("refused");
      return qc(n.signEvent(c), n.getPublicKey());
    }
    case "publicProfileRead":
    case "publicProfileSave": {
      const { signer: n } = A();
      if (u.signerOnly || u.deviceGrant || !u.accountId || Re || !ke(D()))
        throw Error("Open your full account at BitLogin.");
      const r = n.getPublicKey(), s = [.../* @__PURE__ */ new Set([...u.relays, ...G, ...K])].slice(0, 10), a = $(s);
      let i;
      try {
        const l = await a.queryQuorum({ kinds: [Ve], authors: [r], limit: 2 });
        if (!l.quorumMet || l.respondedCount < 2) throw Error("Cannot check your relays.");
        i = Ge(l.outcomes.flatMap((d) => d.events), r);
      } finally {
        a.closeAll();
      }
      const c = $([.../* @__PURE__ */ new Set([...i, ...s])].slice(0, 16));
      try {
        const l = await c.queryQuorum({ kinds: [0], authors: [r], limit: 2 });
        if (!l.quorumMet || l.respondedCount < 2) throw Error("Cannot check your profile.");
        const d = l.outcomes.flatMap((g) => g.events).filter((g) => g.kind === 0 && g.pubkey === r && C(g)).sort((g, v) => v.created_at - g.created_at || g.id.localeCompare(v.id))[0];
        if (tt(await w.get(nt))?.pubkey !== r || A().signer !== n) throw Error("Account changed.");
        if (e === "publicProfileRead") return wd(r, d);
        const f = n.signEvent(Em(r, d, t, Math.floor(Date.now() / 1e3))), p = Z(await c.publishAll(f, 6e3)), h = p ? bh(f, r) : null;
        if (h && u.signer === n) {
          const g = await te(w).catch(() => null), v = tt(await w.get(nt));
          if (u.signer !== n || v?.pubkey !== r) throw Error("Account changed.");
          u.profile = h, g && await Ce(w, Zi(g, r, h));
        }
        return { accepted: p, ...h ? { profile: h } : {} };
      } finally {
        c.closeAll();
      }
    }
    case "profileContent": {
      const { signer: n } = A(), r = n.getPublicKey(), s = [.../* @__PURE__ */ new Set([...u.relays, ...G, ...K])].slice(0, 10);
      if (s.length === 0) return { content: null, answered: !1 };
      const a = $(s);
      try {
        const i = await a.queryQuorum({ kinds: [0], authors: [r], limit: 2 }, 3500), c = i.outcomes.flatMap((l) => l.events).filter((l) => l.kind === 0 && l.pubkey === r && C(l)).sort((l, d) => d.created_at - l.created_at)[0];
        return { content: c ? c.content : null, answered: i.respondedCount > 0 };
      } finally {
        a.closeAll();
      }
    }
    // The mints people recommend (NIP-87): read from relays, counted one voice per account, the user's own follows
    // first. It reads public notes and the user's follow list, and writes nothing.
    case "ecashMints": {
      const { signer: n } = A(), r = n.getPublicKey(), s = [.../* @__PURE__ */ new Set([...G, ...K])].slice(0, 8);
      if (s.length === 0) return { mints: [] };
      const a = Mt(s);
      try {
        const [i, c] = await Promise.all([
          a.queryQuorum({ kinds: [Bu], "#k": [Fu], limit: 500 }, 5e3),
          a.queryQuorum({ kinds: [yn], authors: [r], limit: 2 }, 4e3)
        ]), l = c.outcomes.flatMap((f) => f.events).filter((f) => f.pubkey === r && f.kind === yn && C(f)).sort((f, p) => p.created_at - f.created_at)[0], d = new Set((l?.tags ?? []).filter((f) => f[0] === "p" && typeof f[1] == "string").map((f) => f[1])), y = new Map(i.outcomes.flatMap((f) => f.events).filter((f) => C(f)).map((f) => [f.id, f]));
        return { mints: uv([...y.values()], d) };
      } finally {
        a.closeAll();
      }
    }
    // The browser's own copies, asked of no relay and writing nothing: shown at once, marked as being checked, while
    // the careful read above runs behind them (docs/panel-speed-2026-11-23.md). A full session only, as the loads are.
    // ---- The wallet's seed (docs/ecash-seed-counter.md). A full session only: none of these is on the list a
    // handed-over session may ask, so no embedded signer, and so no site, can have an output made or a lane read.
    // The seed is made here from the account's key and never leaves: the page is handed the outputs alone.
    // The worker keeps the counters too (2026-11-25, the review's finding 3): an output's secret and blinding factor are
    // handed over only for counters it reserves itself, for one operation, under the lock every tab shares. Anything
    // else is a blinded message, or a finished proof for a signature the mint already made.
    case "ecashLaneGet":
    case "ecashDraw":
    case "ecashReserve":
    case "ecashForward":
    case "ecashTrialOutput":
    case "ecashRepin": {
      if ((!u.signer || $e()) && Fe) throw Uc();
      const { signer: n, everydayPrivateKey: r } = A(), s = { signer: n, store: w, seed: () => dc(r), lock: St() }, a = t;
      return e === "ecashRepin" ? await Kv(s, a.keysetId, a.keyset) : e === "ecashLaneGet" ? { state: await Sv(s, a.keysetId) } : e === "ecashDraw" ? { state: await Tv(s, a.keysetId, a.lane) } : e === "ecashReserve" ? await Nv(s, a.keysetId, a.amounts, a.keyset) : e === "ecashForward" ? { state: await Cv(s, a.keysetId, a.next) } : { output: await Mv(s, a.keysetId, a.keyset) };
    }
    // Blinded messages, and proofs for signatures the mint proved it made (DLEQ, checked here), and only where the
    // worker has the lock every tab shares (the review's second finding 1).
    case "ecashBlinded":
    case "ecashUnblind": {
      if ((!u.signer || $e()) && Fe) throw Uc();
      const { signer: n, everydayPrivateKey: r } = A(), s = { signer: n, store: w, seed: () => dc(r), lock: St() }, a = t;
      return e === "ecashBlinded" ? { blinded: await _v(s, a.keysetId, a.from, a.count) } : { proofs: (await Pv(s, a.keysetId, a.keyset, a.found)).map((i) => ({ id: i.id, amount: Number(i.amount), secret: i.secret, C: i.C })) };
    }
    // Whether what a mint is about to issue can be kept: asked by a claim before it asks the mint, so that after a
    // sign-out by clearing, past the grace, a paid invoice is left at the mint rather than made into proofs that
    // nothing would keep.
    case "ecashCanKeep": {
      if (u.signer && !$e() || Fe) return { keep: !0 };
      if (!u.signer && Pr && tt(await w.get(nt).catch(() => {
      }))?.pubkey === Pr) {
        const n = await wn();
        if (n.restored && n.everydayPublicKey === Pr) return { keep: !0 };
      }
      return { keep: !1 };
    }
    case "ecashPeek":
    case "drivePeek":
    case "receiptsPeek": {
      const { signer: n } = A();
      e === "receiptsPeek" && Ye();
      const r = { signer: n, store: w };
      return e === "ecashPeek" ? await Lv(r) : e === "drivePeek" ? await em(r) : await dv(r);
    }
    case "ecashFunding":
      return { funding: await Wv({ signer: A().signer, store: w }, t) };
    case "ecashBegun":
      return { begun: await Gv({ signer: A().signer, store: w }, t) };
    case "ecashLoad":
    case "ecashSetMints":
    case "ecashKeepTrial":
    case "ecashRoll": {
      if ((!u.signer || $e()) && Fe && e === "ecashRoll") return qm(t);
      const { signer: n } = A(), r = n.getPublicKey(), s = $([.../* @__PURE__ */ new Set([...G, ...K])].slice(0, 8)), a = s.queryQuorum({ kinds: [Ve], authors: [r], limit: 2 }, 4e3).then((d) => Ge(d.outcomes.flatMap((y) => y.events), r)).catch(() => []).then((d) => (d.length && u.signer === n && (u.relays = d), d)).finally(() => s.closeAll());
      let i = u.relays;
      if (i.length === 0) i = await a;
      else {
        const d = await Promise.race([a, new Promise((y) => setTimeout(() => y([]), xm))]);
        d.length && (i = d);
      }
      const c = [.../* @__PURE__ */ new Set([...i, ...K])].slice(0, 16), l = Ze(c);
      try {
        const d = { signer: n, store: w, relays: l };
        if (e === "ecashLoad") return await xv(d);
        if (e === "ecashSetMints") return await Uv({ ...d, newKey: () => we(se()) }, t.mints);
        if (e === "ecashKeepTrial") return await $v(d, t.trial);
        const y = t;
        return y.history && (y.history = { direction: y.history.direction, amount: y.history.amount, ...u.signerOnly && u.vr && u.site && y.history.direction === "out" ? { vr: u.site } : {} }), await id(d, y, () => it({ notify: "ecash-sealed", id: o }));
      } finally {
        l.closeAll();
      }
    }
    case "vaultStatus":
      return u.signer ? u.connectionVaultRoot ? { enabled: !0, vaultPublicKey: Bs().vaultPublicKey } : { enabled: !1, reason: u.vaultKnown ? "no-vault" : "stale-cache" } : { enabled: !1 };
    case "vaultList": {
      const { connections: n, rollbackWarnings: r, unreadable: s, truncated: a, quorumMet: i } = await Rr();
      return { connections: n.map(gn), rollbackWarnings: r, unreadable: s, truncated: a, quorumMet: i };
    }
    case "vaultSaveNwc": {
      const n = t, r = Jo(n.site), s = Bs(), a = Yi(n.uri), i = n.label.trim().slice(0, 120) || "Wallet connection", { record: c, event: l } = await s.createConnection({
        connection_type: "nwc",
        tier: "connectable",
        label: i,
        credential: a,
        application_binding: { origin: r, app_pubkey: null }
      });
      if (!(await s.publish({
        event: l,
        connectionId: c.connection_id,
        relayUrls: K,
        store: w
      })).success)
        throw new Error("The connection could not be saved to enough relays. Please try again.");
      const y = await s.decryptEvent(l);
      return gn(y);
    }
    case "vaultFindForOrigin": {
      const n = Jo(t.site), { connections: r } = await Rr(), s = r.find(
        (a) => a.record.connection_type === "nwc" && a.record.state === "active" && a.record.application_binding.origin === n
      );
      return { connection: s ? gn(s) : null };
    }
    case "vaultRevealNwc": {
      const n = t, r = Jo(n.site), { connection: s } = await jo(n.connectionId);
      if (s.record.connection_type !== "nwc" || s.record.state !== "active")
        throw new Error("That connection is not an active wallet connection.");
      const a = s.record.application_binding.origin;
      if (a !== null && a !== r)
        throw new Error("That connection belongs to a different site.");
      const i = s.record.credential;
      return wu(i), { uri: eg(i) };
    }
    case "vaultSetBinding": {
      const n = t, { vault: r, connection: s } = await jo(n.connectionId), a = n.origin === null ? null : D(), { record: i, event: c } = await r.updateConnection(s, {
        application_binding: { origin: a, app_pubkey: null }
      });
      if (!(await r.publish({
        event: c,
        connectionId: i.connection_id,
        relayUrls: K,
        store: w
      })).success) throw new Error("The change could not reach enough relays. Please try again.");
      const d = await r.decryptEvent(c);
      return gn(d);
    }
    case "vaultDelete": {
      const n = t, { vault: r, connection: s } = await jo(n.connectionId), { record: a, event: i } = await r.deleteConnection(s);
      if (!(await r.publish({
        event: i,
        connectionId: a.connection_id,
        relayUrls: K,
        store: w
      })).success) throw new Error("The deletion could not reach enough relays. Please try again.");
      try {
        const l = r.buildDeletionRequest(s.event.id), d = new F(K);
        await d.publishAll(l), d.closeAll();
      } catch {
      }
      return {};
    }
    case "vaultOfferCheck": {
      const n = t, r = D(), s = Yi(n.uri), { connections: a } = await Rr(), i = a.find(
        (c) => c.record.connection_type === "nwc" && tg(c.record.credential, s)
      );
      return i ? i.record.application_binding.origin !== r ? { duplicate: !1 } : { duplicate: !0, connection: gn(i) } : { duplicate: !1 };
    }
    default:
      throw new Error(`Unknown worker action: ${e}`);
  }
}
const Zm = /* @__PURE__ */ new Set([
  "configure",
  "register",
  "previewImportKey",
  "login",
  "recover",
  "previewPhraseRebuild",
  "rebuildFromPhrase",
  "completeRecovery",
  "changePassword",
  "publishProfileAndRelayLists",
  "getPublicKey",
  "signEvent",
  "signBacklog",
  "previewBacklogImport",
  "postBacklogImport",
  "nip44Encrypt",
  "nip44Decrypt",
  "nip04Encrypt",
  "nip04Decrypt",
  "exportIdentity",
  "buildRecoveryExport",
  "repairReplicas",
  "checkReplicaHealth",
  "relaysChange",
  "relaysAdd",
  "publicRelays",
  "publicRelaysSave",
  "getSessionStatus",
  "restoreSession",
  "logout",
  "handoffBegin",
  "handoffExport",
  "handoffAccept",
  "accountAccept",
  "pairBegin",
  "pairPoll",
  "pairCancel",
  "headsetBegin",
  "headsetPoll",
  "headsetCancel",
  "devicesOut",
  "vrOff",
  "vrNotice",
  "vrAllowMore",
  "vrAllowApp",
  "vrPayments",
  "signedInList",
  "messagesAuth",
  "pairFind",
  "pairQrShow",
  "pairQrPoll",
  "pairFound",
  "pairEnd",
  "pairAnswer",
  "pairOutcome",
  "headsetSend",
  "headsetTell",
  "guestSeal",
  "pairPick",
  "vrProposeCheck",
  "vrDelete",
  "signerKeep",
  "signerRestore",
  "guestStatus",
  "knownVisitor",
  "noAskSet",
  "noAskList",
  "noAskForget",
  "liftReady",
  "liftSeal",
  "liftOpen",
  "liftDone",
  "liftSessionReady",
  "liftSessionSeal",
  "liftSessionOpen",
  "moveReady",
  "moveSeal",
  "moveOpen",
  "signerCount",
  "signerForget",
  "signerHold",
  "signerHeld",
  "appEncrypt",
  "appDecrypt",
  "appDecryptEvent",
  "loadProfile",
  "roomPass",
  "worldSave",
  "worldFind",
  "worldOpen",
  "worldFollow",
  "worldBagAdd",
  "worldScore",
  "worldAchieve",
  "worldSeal",
  "worldUnwrap",
  "worldReach",
  "sessionsAuth",
  "sessionsSeal",
  "sessionsOpen",
  "sessionsRelayLoad",
  "sessionsRelaySave",
  "takeBack",
  "signerCheck",
  "signerWatch",
  "widgetCheck",
  "carryReady",
  "carrySeal",
  "carryOpen",
  "windowGuestReady",
  "windowGuestOpen",
  "accountsList",
  "accountsSwitch",
  "accountsAdd",
  "accountsRemove",
  "lockStatus",
  "lockEnable",
  "lockSetDevice",
  "lockRemoveDevice",
  "lockDisable",
  "lockNow",
  "lockOpen",
  "ecashLoad",
  "ecashSetMints",
  "ecashRoll",
  "ecashMints",
  "publicProfileRead",
  "publicProfileSave",
  "profileContent",
  "lookCurrent",
  "lookSave",
  "itemCurrent",
  "itemSave",
  "ecashLaneGet",
  "ecashDraw",
  "ecashReserve",
  "ecashForward",
  "ecashBlinded",
  "ecashUnblind",
  "ecashTrialOutput",
  "ecashRepin",
  "ecashKeepTrial",
  "ecashPeek",
  "ecashBegun",
  "ecashFunding",
  "ecashCanKeep",
  "drivePeek",
  "receiptsPeek",
  "payProfile",
  "payListing",
  "unlockAuth",
  "guestListFind",
  "guestListSign",
  "receiptsLoad",
  "receiptsKeep",
  "paySettingsLoad",
  "paySettingsSave",
  "driveLoad",
  "driveSave",
  "blossomAuth",
  "bitrelayCall",
  "bitrelayMemory",
  "blossomServers",
  "blossomSetServers",
  "vaultStatus",
  "vaultList",
  "vaultSaveNwc",
  "vaultFindForOrigin",
  "vaultRevealNwc",
  "vaultSetBinding",
  "vaultDelete",
  "vaultOfferCheck",
  "nip46Connect",
  "nip46NostrconnectStart",
  "nip46NostrconnectAwait",
  "nip46SignEvent",
  "nip46Nip44Encrypt",
  "nip46Nip44Decrypt",
  "nip46Nip04Encrypt",
  "nip46Nip04Decrypt",
  "nip46Disconnect"
]);
Rf((e) => {
  const t = e.data;
  if (!t || typeof t != "object" || typeof t.id != "string") return;
  if (typeof t.action != "string" || !Zm.has(t.action)) {
    const a = {
      id: t.id,
      ok: !1,
      error: `Unknown worker action: ${String(t.action)}`,
      errorName: "Error"
    };
    it(a);
    return;
  }
  const { id: o, action: n, payload: r } = e.data;
  (Rm(n) ? (a) => a() : (a) => Qa.run(Om(n), a))(() => Vs(n, r, o)).then(
    (a) => {
      it({ id: o, ok: !0, result: a });
    },
    (a) => {
      it(Pm(o, a));
    }
  );
});
