// AUTO-GENERATED - do not edit.
/**
 * Spiked Carapace: while it lasts the first damage of each source a player controls turns back on
 * the source, which takes it and a stun while none of it lands on Nyx; that source's later damage
 * lands. The game keeps the sources it turned back on the server alone: they are noted from the
 * damage it deals (`entity_hurt`, its ability the inflictor).
 */
declare class modifier_nyx_assassin_spiked_carapace extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public IsBuff(): this is IBuff
	/** Whether it turns back the next damage of `source`: once for each source a player controls. */
	public TurnsBack(source: Unit): boolean
	/**
	 * The first hit of `attacker` turned back: `damage_reflect_pct` percent of it before Nyx's own
	 * reductions, of the hit's own kind, and a stun for `stun_duration`, both as it lands.
	 */
	public AttackAnswer(attacker: Unit, raw: number, out: IAttackAnswer): boolean
	/**
	 * The first of the hits `hits` of a cast of `ability` landing on Nyx while it lasts deals none,
	 * its owner not turned back yet (`TurnsBack`).
	 */
	public HitsBeyond(ability: Ability, target: Unit, hits: DamageHits): number
	/**
	 * Notes the damage the unit of index `attacker` dealt the unit of index `victim` with the
	 * entity of index `inflictor`: the carapace turning the victim's hit back.
	 */
	public static Hurt(attacker: number, victim: number, inflictor: number): void
	public get IsPurgable(): boolean
}
