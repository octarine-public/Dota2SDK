// AUTO-GENERATED - do not edit.
/**
 * Moment of Courage: every `trigger_attacks`-th attack begun at Legion Commander has her strike her
 * own target at once. `StackCount` is how many are left.
 */
declare class modifier_legion_commander_moment_of_courage extends Modifier {
	/**
	 * Game time, in seconds, the last attack its parent began reaches its attack point:
	 * `GameState.RawGameTime` plus its `AttackPoint` as an `ACT_DOTA_ATTACK` gesture starts; 0
	 * before any. Until then the modifier gives 1000 attack speed, switched off under Break.
	 */
	public GestureLastUpdate: number
	/**
	 * Her strikes at `victim`, the unit she attacks, as the attacks on their way to her begin; none
	 * while she is broken.
	 */
	public TriggeredBlows(victim: Unit, horizon: number, out: IncomingDamageEntry[]): void
}
