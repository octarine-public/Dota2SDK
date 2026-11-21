// AUTO-GENERATED - do not edit.
/**
 * Spirit Siphon: a debuff, `modifier_death_prophet_spirit_siphon_slow`, that drains its target for
 * `haunt_duration` while it stays within the cast range and `siphon_buffer` of Death Prophet. A
 * unit that wears it takes no second one, whoever cast it: the game refuses the cast
 * (`dota_hud_error_spirit_siphon_already_haunting`) and the charge is kept. Aghanim's Scepter adds
 * `max_health_damage_pct` of the target's max health a second and takes `attack_slow` attack
 * speed.
 */
declare class death_prophet_spirit_siphon extends Ability implements IDebuff {
	public readonly DebuffModifierName = "modifier_death_prophet_spirit_siphon_slow"
	public IsDebuff(): this is IDebuff
	/**
	 * The siphon deals its damage only as it drains: `damage` and, with Aghanim's Scepter,
	 * `max_health_damage_pct` of max health a second, over each quarter second, the first a quarter
	 * second after it lands, the last as it ends (`haunt_duration`), while the link holds. The
	 * quarter second is the server's own, not in the data, which gives both a second.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
}
