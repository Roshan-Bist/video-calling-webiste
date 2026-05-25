## To Update after deployement
1. Events haru sabai first maii fetch garera lyaye pani recent events ra completed events ko laagi feri API call garirako xa
2. Tyo events haru dekhauxa ni format (QueryState ko dispNumber 0) ra (QueryStateTwo ko dispNumber 3) yo dubai ko euta xutai structure banayera use garna milxa 
3. Paxi gayera millions laii 1M ra thousands haru laii 1K haru mah dekhaune logic
4. Defactorize QueryState and all because sabai ko laagi nacahiine pani import vairako xa
5. Fix contexts like toggleContext login ra register mah pani gaiiraxa
6. React query mah keys navako haru
7. Combine fetch data functions 
8. Hamro tyo roles haru edit garne mah pani feri API call garnu parxa ra? Figure it out
9. Organizer routing 
10. Roles vanne const array dui ota thau mah use vako xa, import it in one place ? 
11. Add events garna ali kati garo xa aile , due to pop up screen use, can be fixed by making a new screen for them
12. Artist name, cast name jun array line input fields haru lai pani beautify garne
13. Jun component mah if ( ) then display xa, tesma tyo if else bahira kunai pani block declare gareko nahos.
14. Check for country events
15. session ko id context mah rakhnu vanda prop passing ni milxa jasto dekhiraheko xa
16. Action button mah click garda individual fetching garnu vanda sabai fetch gareko haru batai [i] where i is the counter lina milxa 
17. If else ko anusar render hune mah prop naline
18. Fix QueryState for organizer

## Issue



## Ek din basera
1. Unique key props

## Current need fixings 
1. Currently the organizer login leads to admin dashboard because organizer dashboard hasn't been fixed yet