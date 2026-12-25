// AUTO-GENERATED - do not edit.
/**
 * Sticky Bomb: a bomb thrown at a point that chases and sticks to a hero near it, going off as its
 * `modifier_techies_sticky_bomb_countdown` runs out.
 */
declare class techies_sticky_bomb extends Ability implements INuke {
	public IsNuke(): this is INuke
	/** The blast stuns with `explosion_stun_duration`, which a talent gives. */
	public get AppliesUnitState(): bigint
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	/**
	 * The bomb flies `duration` to the point and goes off `countdown` after; its `speed` is the
	 * chase of a hero it sticks to.
	 */
	public GetBaseActivationDelayForLevel(level: number): number
}
