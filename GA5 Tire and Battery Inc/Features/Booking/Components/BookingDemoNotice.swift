//
//  BookingDemoNotice.swift
//  GA5 Tire and Battery Inc
//

import SwiftUI

struct BookingDemoNotice: View {
    var body: some View {
        HStack(alignment: .top, spacing: Spacing.sm) {
            Image(systemName: "info.circle.fill")
                .foregroundStyle(Color.accent)
            Text(AppCopy.demoBookingNotice)
                .font(.appCaption)
                .foregroundStyle(Color.textSecondary)
                .fixedSize(horizontal: false, vertical: true)
        }
        .accessibilityElement(children: .combine)
    }
}

#Preview {
    BookingDemoNotice()
        .padding()
        .appScreenBackground()
}
