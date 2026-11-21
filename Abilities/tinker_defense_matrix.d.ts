// AUTO-GENERATED - do not edit.
/**
 * Defense Matrix: a barrier on a unit of Tinker's side (cast at it, or at himself) taking
 * `damage_absorb` of any damage for `barrier_duration`, the unit resisting statuses meanwhile.
 */
declare class tinker_defense_matrix extends Ability {
	/** Its barrier takes `damage_absorb` of any damage. */
	public BarrierOn(_target: Unit): number
	/** Under it the unit has `status_resistance` percent: a hold landing then is that much shorter. */
	public StatusResistanceOn(_target: Unit): number
	/** The barrier stands `barrier_duration`. */
	public GuardDuration(_target: Unit): number
}
