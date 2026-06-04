//
//  ContactHoursSection.swift
//  GA5 Tire and Battery Inc
//

import SwiftUI

struct ContactHoursSection: View {
    let schedule: [DayHours]

    var body: some View {
        VStack(alignment: .leading, spacing: Spacing.md) {
            SectionHeader(title: AppCopy.businessHours)
            VStack(spacing: Spacing.xs) {
                ForEach(schedule, id: \.self) { day in
                    HStack {
                        Text(day.weekday.shortName)
                            .font(.appSubheadline)
                            .foregroundStyle(Color.primary)
                            .frame(width: 40, alignment: .leading)
                        Text(day.displayText)
                            .font(.appBody)
                            .foregroundStyle(Color.textSecondary)
                        Spacer()
                    }
                    .padding(.vertical, Spacing.xs)
                }
            }
            .appCardStyle()
        }
    }
}

#Preview {
    ContactHoursSection(schedule: BusinessConfig.hours.schedule)
        .padding()
        .appScreenBackground()
}
