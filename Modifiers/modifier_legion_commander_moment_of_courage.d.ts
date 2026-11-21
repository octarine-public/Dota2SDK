// AUTO-GENERATED - do not edit.
declare class modifier_legion_commander_moment_of_courage extends Modifier {
	/**
	 * Game time, in seconds, the last attack its parent began reaches its attack point:
	 * `GameState.RawGameTime` plus its `AttackPoint` as an `ACT_DOTA_ATTACK` gesture starts; 0
	 * before any. Until then the modifier gives 1000 attack speed, switched off under Break.
	 */
	public GestureLastUpdate: number
}
