import React, { useMemo } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useStore } from '@store';
import { TENANCIES_I18N, tTenancy } from '../utils/tenanciesI18n';

const makeStyles = colors =>
  StyleSheet.create({
    wrapper: { gap: 6, marginBottom: 12 },
    label: { color: colors.textSecondary, fontSize: 12, fontWeight: '600' },
    options: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    option: {
      borderWidth: 1,
      borderColor: colors.inputBorder,
      backgroundColor: colors.inputBackground,
      borderRadius: 8,
      paddingHorizontal: 12,
      paddingVertical: 8,
    },
    optionSelected: {
      borderColor: colors.cardSelectedBorder,
      backgroundColor: colors.cardSelectedBackground,
    },
    optionTitle: { color: colors.inputText, fontSize: 13, fontWeight: '600' },
    optionTitleSelected: { color: colors.cardSelectedText },
    optionMeta: { color: colors.textMuted, fontSize: 11 },
    hint: { color: colors.textMuted, fontSize: 12 },
  });

const serverTitle = server => `#${server.id} · ${server.dbHost} / ${server.dbName}`;

export default function TenancyServerPicker({ servers, selectedId, onSelect }) {
  const colors = useStore('theme')?.getters?.colors || {};
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const selected = String(selectedId || '');

  const renderOption = (key, title, meta, isSelected, onPress) => (
    <TouchableOpacity
      key={key}
      style={[styles.option, isSelected && styles.optionSelected]}
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ selected: isSelected }}>
      <Text style={[styles.optionTitle, isSelected && styles.optionTitleSelected]}>{title}</Text>
      {meta ? <Text style={styles.optionMeta}>{meta}</Text> : null}
    </TouchableOpacity>
  );

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{tTenancy(TENANCIES_I18N.server)}</Text>
      <View style={styles.options}>
        {servers.map(server =>
          renderOption(
            server.id,
            serverTitle(server),
            `${server.dbUser} · ${server.tenancies} ${tTenancy(TENANCIES_I18N.serverTenancies)}`,
            selected === String(server.id),
            () => onSelect(server),
          ),
        )}
        {renderOption('new', tTenancy(TENANCIES_I18N.newConnection), null, selected === '', () => onSelect(null))}
      </View>
      {selected !== '' ? <Text style={styles.hint}>{tTenancy(TENANCIES_I18N.serverHint)}</Text> : null}
    </View>
  );
}
