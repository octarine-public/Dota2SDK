// AUTO-GENERATED - do not edit.
declare class templar_assassin_psi_blades extends Ability {
	/** How far the spill reaches: the attack range plus the spill distance behind the target. */
	public get CastRange(): number
	/** How far past the unit an attack lands on its spill goes, centre to centre. */
	public get SpillRange(): number
	/** How far to either side of its line the spill takes a unit, by the unit's centre. */
	public get SpillWidth(): number
	/** Whether the owner's attacks spill now: learned, and its passives not broken. */
	public get Spills(): boolean
	/**
	 * Whether an attack of the owner's from `from` (where it stands, by default) landing on a unit
	 * at `through` spills onto a unit at `target`. The spill is a strip from `through` straight on
	 * away from the attacker, `SpillRange` long and `SpillWidth` to either side, no hull counted.
	 * Its damage is pure, so it lands on a unit attacks cannot hit, and the attacked unit may be
	 * the owner's own Psionic Trap. None while its attacks do not spill (`Spills`).
	 * @example
	 * const strikes = blades.SpillsOnto(trap.Position, enemy.Position)
	 */
	public SpillsOnto(through: Vector3, target: Vector3, from?: Vector3): boolean
	/**
	 * The owner's living Psionic Trap an attack of its from where it stands spills through onto
	 * `target`, taken where it stands as that attack lands (`Unit.GetAttackLandingTime`): the
	 * nearest such trap to the owner, none without one. A trap takes two of the owner's attacks.
	 * @example
	 * const trap = enemy.IsAttackImmune ? blades.SpillTrap(enemy) : undefined
	 */
	public SpillTrap(target: Unit): Nullable<npc_dota_templar_assassin_psionic_trap>
	/**
	 * Where the owner attacks a living Psionic Trap of its from for the spill to go through onto
	 * `target`, into `out`: behind the trap on the line from the target through it, as far off
	 * the trap as the owner stands now, no nearer than `least` and no farther than `most`. The
	 * target is taken where it stands as an attack ordered now lands. Of the traps it is within
	 * the spill's reach of then, the one whose spot is nearest; returns the owner's way to it,
	 * `Infinity` without such a trap.
	 * @example
	 * const walks = blades.SpillStand(enemy, 200, hero.GetAttackRange(), spot) < 350
	 */
	public SpillStand(target: Unit, least: number, most: number, out: Vector3): number
}
