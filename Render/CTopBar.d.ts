// AUTO-GENERATED - do not edit.
/** Which rectangle of a top bar player slot to read. */
type PlayerRect = PlayerRect.Slot | PlayerRect.HeroImage | PlayerRect.HealthBar | PlayerRect.ManaBar | PlayerRect.Buyback | PlayerRect.RespawnTimer | PlayerRect.TPIndicator | PlayerRect.TPIcon | PlayerRect.UltReadyIndicator | PlayerRect.Salute | PlayerRect.COUNT
declare namespace PlayerRect {
	type Slot = 0
	type HeroImage = 1
	type HealthBar = 2
	type ManaBar = 3
	type Buyback = 4
	type RespawnTimer = 5
	type TPIndicator = 6
	type TPIcon = 7
	type UltReadyIndicator = 8
	type Salute = 9
	type COUNT = 10
}
/**
 * One player slot of the top bar, addressed by its position in the team's container: the id of
 * every slot no player sits in ends in `Player-1`.
 */
interface CTopBarPlayer {
	/**
	 * True while a player sits in this slot.
	 *
	 * The game keeps five slot panels per team whether or not five players are in the match and
	 * lays the spare ones out like the rest, so this is the only thing telling them apart.
	 */
	get IsAssigned(): boolean
	/**
	 * True while the slot belongs to the team the local player is against.
	 *
	 * The game marks those slots itself, and that marking is exactly what decides whether it
	 * lays a health bar, mana bar or teleport indicator out at all: without vision it leaves
	 * them out of layout entirely. It is also which way round the slot's contents are slanted,
	 * so it says whether geometry taken from another slot has to be flipped.
	 */
	get IsEnemy(): boolean
	/** The whole slot, in screen pixels; undefined while it takes part in no layout. */
	get Slot(): Nullable<Rectangle>
	/** The slot's hero portrait; undefined while it takes part in no layout. */
	get HeroImage(): Nullable<Rectangle>
	/**
	 * Where the game paints the slot's health bar: 11 px at 1080p below its layout box, or where
	 * the stylesheet puts it while there is no layout at the slot's scale. Undefined only while
	 * the slot takes part in no layout.
	 */
	get HealthBar(): Nullable<Rectangle>
	/** The slot's mana bar, placed the way {@link CTopBarPlayer.HealthBar} is. */
	get ManaBar(): Nullable<Rectangle>
	/** The slot's buyback indicator, placed as {@link CTopBarPlayer.Rect} says. */
	get Buyback(): Nullable<Rectangle>
	/** The slot's respawn timer, placed as {@link CTopBarPlayer.Rect} says. */
	get RespawnTimer(): Nullable<Rectangle>
	/**
	 * The box of the slot's teleport indicator, placed as {@link CTopBarPlayer.Rect} says. The
	 * icon painted in it is {@link CTopBarPlayer.TPIcon}.
	 */
	get TPIndicator(): Nullable<Rectangle>
	/**
	 * The teleport button as it is painted, which is smaller than the box it sits in.
	 *
	 * `dota_hud_top_bar.css` gives `#TopBarTPIcon` a `ui-scale: 80%`, so the 48px button
	 * inside it is laid out at 38.4x38.4 at 1080p, centred in the 51x51 indicator.
	 */
	get TPIcon(): Nullable<Rectangle>
	/** The slot's ultimate indicator, placed as {@link CTopBarPlayer.Rect} says. */
	get UltReadyIndicator(): Nullable<Rectangle>
	/** The slot's `Bounties` panel; undefined while it takes part in no layout. */
	get Salute(): Nullable<Rectangle>
	/**
	 * Where the game paints this part of the slot: measured when it can be, and taken from
	 * the stylesheet when the game lays nothing out to measure at the current resolution.
	 */
	Rect(kind: PlayerRect): Nullable<Rectangle>
	/**
	 * Where the game paints this part of the slot, from its own layout: the health and mana bars
	 * 11 px at 1080p below their layout box, every other part where it is laid out. Undefined
	 * while the panel takes part in no layout, and while a part the stylesheet sizes is laid out
	 * more than 1 px off the stylesheet's size at the slot's scale.
	 */
	Measured(kind: PlayerRect): Nullable<Rectangle>
	/**
	 * Where `dota_hud_top_bar.css` puts this part of the slot, for while the game lays nothing
	 * out to measure, at the scale the slot itself is laid out at: the window's, times any
	 * `ui-scale` the top bar carries. Undefined for a part the stylesheet leaves to whatever is around it, and
	 * while the slot itself is out of layout.
	 */
	Designed(kind: PlayerRect): Nullable<Rectangle>
	/** The panel behind one part of the slot, for what a rectangle does not tell. */
	Panel(kind: PlayerRect): HUDPanel
}
/**
 * One team's half of the top bar.
 *
 * The arrays handed out are reused between calls, so reading a second one rewrites the first:
 * copy what you need to keep.
 */
interface CTopBarTeam {
	/** The team's `TopBarRadiantScore` or `TopBarDireScore` panel. */
	get Score(): Nullable<Rectangle>
	/** The first panel of the team's half of the top bar. */
	get Background(): Nullable<Rectangle>
	/** The first panel inside {@link CTopBarTeam.Background}. */
	get Image(): Nullable<Rectangle>
	/** The team's panel inside the top bar's `SpectatorGoldDisplay`. */
	get SpectatorGoldDisplay(): Nullable<Rectangle>
	/** One entry per player actually in the match on this team, in slot order. */
	get Players(): CTopBarPlayer[]
	/**
	 * One rectangle per player slot the game lays out for this team, in the game's own slot
	 * order, so index by a player's team slot. A slot with no player in it reads undefined rather
	 * than being dropped, which would shift every later index; the coach's slot is no player slot
	 * and is left out.
	 */
	Rects(kind: PlayerRect): Nullable<Rectangle>[]
	/** Lets a team borrow the other side's geometry when the game lays out none of its own. */
	PairWith(other: CTopBarTeam): void
	/**
	 * The geometry of this kind relative to the slot it sits in, taken from the first slot
	 * the game does lay it out for, and whether that slot is an enemy one. Undefined when
	 * this team has none to offer.
	 */
	Offsets(kind: PlayerRect, target: Rectangle): Nullable<boolean>
	/** The panels of that kind belonging to slots a player actually sits in. */
	Panels(kind: PlayerRect): HUDPanel[]
}
/**
 * The top bar: both team rosters, the score, the clock and the spectator gold readouts.
 *
 * Slot order follows the game's own layout, left to right on screen for both teams. Every array
 * property hands back an array the section reuses, so reading another one rewrites it: copy what
 * you need to keep past the next read.
 */
interface CTopBar extends CHUDSection {
	/** The whole top bar. */
	get TopBar(): Nullable<Rectangle>
	/** The clock and day/night icon. */
	get TimeOfDay(): Nullable<Rectangle>
	/** The block the clock is painted on, a little wider and taller than the clock itself. */
	get TimeOfDayBackground(): Nullable<Rectangle>
	/** The strip of event timers under the clock; undefined while the game folds it away. */
	get Timers(): Nullable<Rectangle>
	/**
	 * The round icon of every event timer, in the order the game lays them out: power rune,
	 * bounty rune, wisdom shrine, lotus pool, jungle camps.
	 * @example
	 * const [powerRune] = GUIInfo.TopBar.TimerIcons
	 */
	get TimerIcons(): Nullable<Rectangle>[]
	/** The power rune timer's icon. */
	get PowerRuneTimer(): Nullable<Rectangle>
	/** The bounty rune timer's icon. */
	get BountyRuneTimer(): Nullable<Rectangle>
	/** The wisdom shrine timer's icon. */
	get WisdomShrineTimer(): Nullable<Rectangle>
	/** The lotus pool timer's icon. */
	get LotusPoolTimer(): Nullable<Rectangle>
	/** The jungle camps timer's icon. */
	get JungleCampsTimer(): Nullable<Rectangle>
	/** The "time until day/night" label the game shows while ALT is held. */
	get TimeOfDayTimeUntil(): Nullable<Rectangle>
	/** The Radiant half of the top bar, with its player slots. */
	get Radiant(): CTopBarTeam
	/** The Dire half of the top bar, with its player slots. */
	get Dire(): CTopBarTeam
	/** The Radiant {@link CTopBarTeam.Score}. */
	get RadiantTeamScore(): Nullable<Rectangle>
	/** The Dire {@link CTopBarTeam.Score}. */
	get DireTeamScore(): Nullable<Rectangle>
	/** The Radiant {@link CTopBarTeam.Image}. */
	get RadiantTeamImage(): Nullable<Rectangle>
	/** The Dire {@link CTopBarTeam.Image}. */
	get DireTeamImage(): Nullable<Rectangle>
	/** The Radiant {@link CTopBarTeam.Background}. */
	get RadiantTeamBackground(): Nullable<Rectangle>
	/** The Dire {@link CTopBarTeam.Background}. */
	get DireTeamBackground(): Nullable<Rectangle>
	/** The Radiant {@link CTopBarTeam.SpectatorGoldDisplay}. */
	get RadiantSpectatorGoldDisplay(): Nullable<Rectangle>
	/** The Dire {@link CTopBarTeam.SpectatorGoldDisplay}. */
	get DireSpectatorGoldDisplay(): Nullable<Rectangle>
	/**
	 * Each Radiant slot as a whole, in slot order; undefined for a slot no player sits in and for
	 * one out of layout.
	 */
	get RadiantPlayers(): Nullable<Rectangle>[]
	/** {@link CTopBar.RadiantPlayers} for the Dire. */
	get DirePlayers(): Nullable<Rectangle>[]
	/**
	 * Each Radiant slot's hero portrait, in slot order; undefined for a slot no player sits in. A
	 * portrait out of layout is borrowed from another slot as with
	 * {@link CTopBar.RadiantPlayersHealthbars}, but the stylesheet has none to fall back on.
	 */
	get RadiantPlayersHeroImages(): Nullable<Rectangle>[]
	/** {@link CTopBar.RadiantPlayersHeroImages} for the Dire. */
	get DirePlayersHeroImages(): Nullable<Rectangle>[]
	/**
	 * Where each Radiant slot's health bar is painted, in slot order; undefined for a slot no
	 * player sits in. A bar {@link CTopBarPlayer.Measured} has no answer for takes its place in
	 * the slot from the first slot that has one, of this team and then the other, mirrored across
	 * the slot between an ally and an enemy slot; failing that, from the stylesheet.
	 */
	get RadiantPlayersHealthbars(): Nullable<Rectangle>[]
	/** {@link CTopBar.RadiantPlayersHealthbars} for the Dire. */
	get DirePlayersHealthbars(): Nullable<Rectangle>[]
	/**
	 * Where each Radiant slot's mana bar is painted, in slot order, placed as
	 * {@link CTopBar.RadiantPlayersHealthbars} describes.
	 */
	get RadiantPlayersManabars(): Nullable<Rectangle>[]
	/** {@link CTopBar.RadiantPlayersManabars} for the Dire. */
	get DirePlayersManabars(): Nullable<Rectangle>[]
	/**
	 * Each Radiant slot's buyback indicator, in slot order, placed as
	 * {@link CTopBar.RadiantPlayersHealthbars} describes.
	 */
	get RadiantPlayersBuybacks(): Nullable<Rectangle>[]
	/** {@link CTopBar.RadiantPlayersBuybacks} for the Dire. */
	get DirePlayersBuybacks(): Nullable<Rectangle>[]
	/**
	 * Each Radiant slot's respawn timer, in slot order, placed as
	 * {@link CTopBar.RadiantPlayersHealthbars} describes.
	 */
	get RadiantPlayersRespawnTimers(): Nullable<Rectangle>[]
	/** {@link CTopBar.RadiantPlayersRespawnTimers} for the Dire. */
	get DirePlayersRespawnTimers(): Nullable<Rectangle>[]
	/**
	 * The box of each Radiant slot's teleport indicator, in slot order, placed as
	 * {@link CTopBar.RadiantPlayersHealthbars} describes.
	 */
	get RadiantPlayersTPIndicators(): Nullable<Rectangle>[]
	/** The painted teleport icons, smaller than the indicator boxes around them. */
	get RadiantPlayersTPIcons(): Nullable<Rectangle>[]
	/** {@link CTopBar.RadiantPlayersTPIcons} for the Dire. */
	get DirePlayersTPIcons(): Nullable<Rectangle>[]
	/** {@link CTopBar.RadiantPlayersTPIndicators} for the Dire. */
	get DirePlayersTPIndicators(): Nullable<Rectangle>[]
	/**
	 * Each Radiant slot's ultimate indicator, in slot order, placed as
	 * {@link CTopBar.RadiantPlayersHealthbars} describes.
	 */
	get RadiantPlayersUltReadyIndicators(): Nullable<Rectangle>[]
	/** {@link CTopBar.RadiantPlayersUltReadyIndicators} for the Dire. */
	get DirePlayersUltReadyIndicators(): Nullable<Rectangle>[]
	/**
	 * Each Radiant slot's {@link CTopBarPlayer.Salute}, in slot order; borrowed from another slot
	 * while out of layout as with {@link CTopBar.RadiantPlayersHeroImages}.
	 */
	get RadiantPlayersSalutes(): Nullable<Rectangle>[]
	/** {@link CTopBar.RadiantPlayersSalutes} for the Dire. */
	get DirePlayersSalutes(): Nullable<Rectangle>[]
	/**
	 * Re-derives every rectangle the section owns rather than reads straight off a panel — the
	 * shifted bars, the ultimate indicator, and anything borrowed from the other side.
	 */
	Refresh(): void
	/**
	 * Paints a translucent box over the top bar's rectangles. The bar, the clock, the timers and
	 * the portraits are boxed only while the game shows them, the scores whenever laid out, and
	 * the bars, buyback indicators, respawn timers, teleport boxes and icons and ultimate
	 * indicators wherever the per-team lists place them, shown or not. Empty slots get no box.
	 */
	DebugDraw(): void
}
