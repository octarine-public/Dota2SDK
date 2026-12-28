// AUTO-GENERATED - do not edit.
/**
 * Trap: springs the caster's Psionic Trap nearest to her, one per cast: cast twice, it springs the
 * nearest and then the next nearest, however far.
 */
declare class templar_assassin_trap extends Ability {
	/** Psionic Trap's, whose trap it springs: its own data names no type. */
	public DamageTypeOf(data: AbilityData): DAMAGE_TYPES
	/**
	 * The burn of the trap it springs, Templar Assassin's nearest, on the units within
	 * `trap_radius` of it as it springs, for `trap_duration` wherever they walk then:
	 * `trap_bonus_damage` split over each `damage_tick_rate`, the first a tick after it springs, the
	 * last as it ends. It burns only once the trap has charged `trap_max_charge_duration` since it
	 * was placed (`TickChance`).
	 */
	public DamageOverTime(out: DamageTicks, _level: number): boolean
	/** Whether the trap it springs is charged and `target` stands within its radius and hull. */
	public TickChance(target: Unit, _tick: number): number
	/**
	 * The trap a cast springs: the caster's living one nearest to her; none without one.
	 * @example
	 * const sprung = trap.NextTrap?.Covers(enemy.Position)
	 */
	public get NextTrap(): Nullable<npc_dota_templar_assassin_psionic_trap>
}
