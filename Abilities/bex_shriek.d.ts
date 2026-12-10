// AUTO-GENERATED - do not edit.
/**
 * Shriek: a channel of `AbilityChannelTime` in which Bex shrieks `projectile_count` times, evenly,
 * the way he faces, each a wave from `projectile_width_start` to `projectile_width_end` wide,
 * flying at `projectile_speed` as far as the cast range, `damage` to each enemy it passes. A cast
 * of any other spell or item ends it. In The Howling Mass the waves go round Bex as far as
 * `radial_blast_radius` (`IsRadial`), cast at nothing with no channel (`AbilityBehaviorMask`).
 */
declare class bex_shriek extends Ability implements INuke {
	public IsNuke(): this is INuke
	/**
	 * In The Howling Mass a cast at nothing, no channel: the game drops an order at a point there
	 * and takes one at nothing, which lays `modifier_bex_shriek_radial` on Bex and starts the
	 * cooldown at once, his channel untouched.
	 */
	public get AbilityBehaviorMask(): DOTA_ABILITY_BEHAVIOR
	/** Whether the waves go round Bex: he is in The Howling Mass. */
	public get IsRadial(): boolean
	public GetBaseAOERadiusForLevel(level: number): number
	public get EndRadius(): number
	public GetBaseSpeedForLevel(level: number): number
	/** One wave's damage: `damage`. */
	public GetBaseDamageForLevel(level: number): number
}
