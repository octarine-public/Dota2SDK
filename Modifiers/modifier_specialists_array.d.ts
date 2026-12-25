// AUTO-GENERATED - do not edit.
/**
 * Specialist's Array: its damage, and on a `proc_chance` chance of a ranged bearer's attack
 * `base_proc_dmg` more on it, with arrows at other enemies beside it.
 */
declare class modifier_specialists_array extends AttackProcModifier {
	/** Its arrow at a unit beside the target: `proc_dmg_pct` percent of the attack and `base_proc_dmg`. */
	public ThrownAttack(shot: TrackingProjectile, _target: Unit, out: IThrownAttack): boolean
	/** The attack's `base_proc_dmg` on its chance; none from an illusion, in melee or while the bearer's own multiple shots are on. */
	public SwingProc(target: Unit, _started: boolean, out: ISwingProc): boolean
	public get IsPurgable(): boolean
}
