// AUTO-GENERATED - do not edit.
/**
 * What a drop of the rolling globe sideshow is (`DarkCarnivalRollingGlobeDrop.Kind`): the number the
 * game puts on control point 2 of its particle, `particles/gameplay/rolling_globe_drop.vpcf`. The game
 * names these numbers only in its compiled code, where each picks the drop's model scale from
 * `dark_carnival_rolling_globe_arena`.
 */
declare const enum EDarkCarnivalRollingGlobeDrop {
	/** `coin_gold_amount` gold for the hero who catches it. */
	Coin = 0,
	/** Not caught: it blows up within `bomb_radius` where it lands. */
	Bomb = 1,
	/** `attribute_tome_all_stats` to every attribute of the hero who catches it. */
	AttributeTome = 2,
	/** A life, falling `life_fall_speed_multiplier` times as fast. */
	Life = 3
}
