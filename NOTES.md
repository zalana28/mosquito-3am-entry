# Design notes

The brief asks for originality and concrete specificity over a template
3 a.m. joke, so the line pins all three required facts to one small scene:
an exact time (3:07 a.m.), a place in the room (by the charger glow), and
the bite site (the left ankle left outside the blanket). The humor is the
mosquito's calm, patient narration — it hovered and waited — landing on
the one ankle the sleeper failed to protect, a detail specific enough
that it could not be templated onto another night.

`main.ts` is a dependency-free Node 22 program: it validates the line is
a single line within the 100-character limit, writes it to
`/output/entry.txt`, and logs the line and its character count.
