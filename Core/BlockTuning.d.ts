// AUTO-GENERATED - do not edit.
/** Coefficients the body block reads. */
interface BlockTuning {
	/**
	 * Units past both hulls a walking unit looks ahead of its next step for a unit walking away
	 * from it, which it then waits on. The game's own, held in its code and not its data.
	 */
	readonly LookAhead: 32
	/**
	 * Seconds either side of a wait the game draws its length within (`CBodyBlock.LookWait`,
	 * `CBodyBlock.ContactWait`). The game's own, held in its code and not its data.
	 */
	readonly WaitSpread: 0.05
	/**
	 * Seconds a target stands with a blocker walking in front of it before it is taken to stand
	 * for a reason of its own rather than to wait on that blocker, wait after wait; 1.5 by default.
	 */
	IdleAfter: number
	/**
	 * The target's steps past the reach of its look ahead, on top of `StartLead`, the place of the
	 * blocker in front lies ahead of the target at the most; 3 by default.
	 */
	FarSteps: number
	/**
	 * Seconds of the target's walk, past the time an order takes to land, added to that distance:
	 * a blocker that waits there before a target that stands is walking when the target comes up
	 * to it. 0.35 by default.
	 */
	StartLead: number
	/**
	 * Seconds past the game's own wait a target standing behind the blocker in front of it is
	 * still taken to be waiting on it; longer than that it stands for a reason of its own: the
	 * blocker in front stands off it where it is, and the target's first step is its new course.
	 * 0.1 by default.
	 */
	WaitGrace: number
	/** Units off its place a blocker stands at most before it is sent there again; 16 by default. */
	HoldTolerance: number
	/** Units a blocker round the target keeps past the nearest it can stand to it; 6 by default. */
	RingSlack: number
	/**
	 * Share of the widest gap the target cannot pass that is left between the blocker in front
	 * and the one beside it while the blockers are too few to close a ring; 0.9 by default.
	 */
	WallShare: number
	/** Seconds of the target's walk its course and pace are averaged over; 1 by default. */
	CourseMemory: number
	/**
	 * Seconds over which the course turns to where the target faces while it walks or waits: a
	 * unit faces the next point of its way, also while it waits on a blocker, so its facing tells
	 * its way sooner than its few steps between two waits do. 0.5 by default.
	 */
	FaceMemory: number
	/**
	 * Radians off its course the target's steps lie, `CourseTurnFrames` in a row, to count as a
	 * new course rather than a way round a blocker; 60 degrees by default.
	 */
	CourseTurn: number
	/** Steps in a row off the course (`CourseTurn`) that make a new course; 4 by default. */
	CourseTurnFrames: number
	/** Seconds between two layouts of the blockers' places; 0.2 by default. */
	AssignEvery: number
	/** Units nearer to a place another blocker has to be to take it over; 60 by default. */
	SwitchMargin: number
	/**
	 * Seconds within which a blocker has to reach its place to be sent there; one that cannot is
	 * left free (`EBlockAction.Free`). 2 by default.
	 */
	FreeAfter: number
	/**
	 * Degrees a leg of the weave in front of the target lies off the target's way at the most; 90
	 * by default, across it: the target's speed is the blocker's advance along its way, and a leg
	 * across the way advances nothing.
	 */
	LegAngle: number
	/**
	 * Degrees a turn from one leg to the next may go beyond the angle the blocker steps at once
	 * from (its turn data): at 0 it never stands to turn; 20 by default, one standing tick at a
	 * hero's turn rate of 0.6 and more at a higher one.
	 */
	TurnOver: number
	/**
	 * Units inside the far edge of the look band (the look reach and one step of the target) the
	 * blocker keeps: nearer than that its legs lean out. 4 by default.
	 */
	BandInside: number
	/**
	 * Degrees a leg leans out for each unit the blocker is nearer than `BandInside` has it; 2 by
	 * default.
	 */
	RadialGain: number
	/** Degrees a leg leans out at the most; 50 by default. */
	RadialOut: number
	/**
	 * Degrees a leg may lead towards the target, beyond what still counts as away from it on the
	 * leg's first step, while the target waits; 15 by default.
	 */
	InwardHeld: number
	/** The same while the target walks; 0 by default. */
	InwardFree: number
	/**
	 * Largest turn in radians followed immediately, 50 degrees by default. On a sharper turn
	 * the blocker shadows the target while checking whether it can still get ahead.
	 */
	SnapAngle: number
	/**
	 * Steps that confirm a new heading or a path around a blocker, 26 by default.
	 * A hero's turn can be accepted earlier when the blocker has enough lead on the new
	 * course or the hero stops immediately behind it.
	 */
	CommitTicks: number
	/**
	 * Ticks of the target's walk the weave starts ahead of the look reach, on top of those an
	 * order takes to act; 8 by default.
	 */
	MeetTicks: number
	/**
	 * Ticks of the target's walk past the look reach, on top of those an order takes to act, the
	 * blocker in front stands before a target that stands; 2 by default. Farther off it is on its
	 * legs for certain when the target comes, but a target that sets off to the side gets by; at
	 * the look reach itself the target's first step is already the way round it.
	 */
	PostTicks: number
	/** The same for a target that does not come nearer; 2 by default. */
	StandTicks: number
	/** The same once the blocker weaves; 4 by default. */
	KeepTicks: number
	/**
	 * Ticks a leg of the weave lasts at the least, 4 by default: moves of one unit are given that
	 * far apart. A script that gives them at another gap (`IBlockMoves.MayMove`) sets this to it.
	 */
	LegTicks: number
	/**
	 * Degrees off the target's way a leg is narrowed to at the least for the sake of its turn; 60
	 * by default.
	 */
	LegLeast: number
	/**
	 * Ticks of the target's walk left over when a turn made before the target is within the look
	 * reach is done; 2 by default.
	 */
	HideTicks: number
	/**
	 * Ticks of the blocker's walk a turn to the next leg is given early, 0.5 by default: half a
	 * step, so it lands on the nearer tick.
	 */
	FlipEarly: number
	/**
	 * Ticks the target stands behind the weave before it is taken to stand for good, 14 by
	 * default: longer than a wait of two units of players at its longest (0.35 s, 10.5 ticks) with
	 * a wait on contact begun in it. A typed number, not read from the waits: a unit nobody
	 * controls waits up to 0.45 s, 13.5 ticks, which it covers by half a tick.
	 */
	IdleTicks: number
	/**
	 * Radians off the target's way, as seen from the target, within which the blocker weaves, 70
	 * degrees by default; beyond it the blocker has to get ahead first.
	 */
	LeanMost: number
	/**
	 * The same for a blocker that does not weave yet, 32 degrees by default: one drawing level with
	 * the target cuts in once it is this far ahead, not into the target's side.
	 */
	LeanEnter: number
	/**
	 * Ticks between two moves of the blockers that are not in front, all of them together, while
	 * the one in front weaves (`BlockSession.SideTicks`); 45 by default. Each such move takes the
	 * cursor off the legs, and the turn after it lands late.
	 */
	SideWeave: number
	/** The same while the blocker in front is on its way to its place; 20 by default. */
	SideMeet: number
	/**
	 * Units ahead of a walking hero, along its drift (`DriftTime`), the second blocker waits at to
	 * take the front over when the first loses it; 340 by default.
	 */
	StandbyLead: number
	/** Units to the side of that way it waits at, clear of the first one's legs; 130 by default. */
	StandbyWide: number
	/**
	 * Distance to a walking hero under which the blockers past the second stand where they are: a
	 * move of theirs takes the cursor off the two that hold it; 1200 by default.
	 */
	SpareNear: number
	/**
	 * Ticks the blocker must have been stepping for a new path of the target to be taken as its
	 * way, 2 by default: a path built while the blocker stood may lead round it.
	 */
	CleanTicks: number
	/**
	 * Units past the pass distance (`CBodyBlock.Contact`) the game's pathfinder keeps from a
	 * standing unit it leads a path round: such a path leaves along a tangent to that ring. The
	 * game's own, held in its code and not its data.
	 */
	readonly TangentRing: 1
	/**
	 * Units the first step of a path may pass the blocker off that tangent and still be a way
	 * round it; 8 by default.
	 */
	TangentSlack: number
	/**
	 * Ticks of the target's walk from the look reach within which a target going round the blocker
	 * is met along its step, not its way; 5 by default.
	 */
	RoundTicks: number
	/**
	 * How many legs beyond where the blocker will be a leg's click is laid; 1 by default. Far
	 * enough not to be reached, near enough for a short way of the cursor.
	 */
	AimLegs: number
	/** Share of the ticks an order takes to act added to that; 0 by default. */
	AimLatency: number
	/** Ticks of the blocker's walk added to that; 6 by default. */
	AimSlack: number
	/**
	 * Units ahead of the blocker its click is laid while it walks beside the target
	 * (`SnapAngle`); 160 by default.
	 */
	ShadowAim: number
	/**
	 * Cosine of the angle off the target's heading the blocker's move may lie at while it walks
	 * beside the target before it is given again; 0.97 by default, 14 degrees.
	 */
	ShadowTurn: number
	/**
	 * Steps of the blocker left to that move's point below which it is given again; 3 by default.
	 */
	ShadowLeft: number
	/**
	 * Steps of the target ahead of the look reach the blocker runs for when it cannot get ahead of
	 * the target at any point of its way; 30 by default.
	 */
	ChaseAhead: number
	/**
	 * Units to the side of the target's way that point lies, on the blocker's side; 20 by
	 * default.
	 */
	Wide: number
	/**
	 * Seconds the drift of a hero is taken over, where it gets to for all its turns: a blocker that
	 * is not in front of it yet cuts along the drift, not along each turn; 2.5 by default. A player
	 * who weaves makes less way than he walks, and that is what a blocker no faster gains on him by.
	 */
	DriftTime: number
	/** Share of its speed a hero drifts at least for the drift to count; 0.3 by default. */
	DriftLeast: number
	/**
	 * Units past the look reach beyond which a hero's turn is not walked beside before its course
	 * is known (`ShadowAim`); 20 by default.
	 */
	ShadowFar: number
	/**
	 * Units along the target's way within which a point to get ahead of it at is looked for; 1500
	 * by default.
	 */
	MeetMost: number
	/**
	 * Units the point to get ahead at has to shift for the blocker to be sent to it again; 30 by
	 * default.
	 */
	MeetShift: number
	/**
	 * Share of the way left to that point its shift has to exceed as well, where that is more than
	 * `MeetShift`; 0.2 by default.
	 */
	MeetShiftShare: number
	/**
	 * Units from the blocker a click of the weave lies at the most; 420 by default. A typed
	 * number, not read from the humanizer: it fits what the screen shows at 16:9 with the camera
	 * kept on the blocker, so no click waits for a pan, except to the south, where the window ends
	 * 370-390 units off. Only a point to get ahead at or to run for lies that far off; the clicks
	 * of the legs lie far inside it.
	 */
	ClickReach: number
	/**
	 * Seconds a move waits before it is sent, as first taken; 0.035 by default. A running mean of
	 * the blocker's own moves replaces it (`DispatchShare`).
	 */
	Dispatch: number
	/** Share of a move's wait taken into that mean; 0.3 by default. */
	DispatchShare: number
	/** Seconds of a move's wait counted into that mean at the most; 0.5 by default. */
	DispatchMost: number
	/**
	 * Share of a tick of that mean rounded down when it is counted in whole ticks; 0.3 by
	 * default.
	 */
	LatencyRound: number
	/**
	 * Ticks after its move acts a blocker that stands is taken to be turning to it, and is not
	 * given the move again; 4 by default.
	 */
	TurnGrace: number
	/**
	 * Steps of the blocker left to a leg's point below which the leg is given again; 2 by
	 * default.
	 */
	LegLeft: number
	/**
	 * Share of its step the blocker has to make across the target's way for its first leg to go
	 * the way it already walks; 0.3 by default.
	 */
	GoingLeast: number
	/** Units the blocker covers in a tick at the least to count as stepping; 0.5 by default. */
	BlockerStep: number
	/**
	 * Units the target covers in a tick at the least to count as stepping for the walk of the
	 * blocker in front; 1 by default. The session's own count of the ticks it stands
	 * (`BlockSession.Still`) takes any move the game sends as a step.
	 */
	TargetStep: number
	/**
	 * Ticks from one `BlockSession.Update` to the next at the most for the walk of the blocker in
	 * front to go on from what it has read; after more (the target was out of sight) it starts
	 * anew, as for a target that is elsewhere at once. 2 by default: an update that comes a tick
	 * late is read as one tick.
	 */
	GapTicks: number
	/**
	 * Cosine of the angle between two steps of the target beyond which the later one is a new
	 * path; 0.9986 by default, 3 degrees.
	 */
	PathTurn: number
	/**
	 * Cosine of the angle within which the target's steps off its way count as one heading
	 * (`CommitTicks`); 0.985 by default, 10 degrees.
	 */
	HeadingTurn: number
	/**
	 * Look reaches from the blocker beyond which the target's step is its way whatever its turn;
	 * 2.5 by default.
	 */
	FarReaches: number
	/**
	 * Units past the pass distance and one step of the blocker within which the target's next step
	 * ends for its wait to be a contact wait, not a look wait; 2 by default.
	 */
	ContactSlack: number
}
