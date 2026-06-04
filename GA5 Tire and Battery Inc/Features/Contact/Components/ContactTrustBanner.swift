//
//  ContactTrustBanner.swift
//  GA5 Tire and Battery Inc
//

import SwiftUI

struct ContactTrustBanner: View {
    let message: String

    var body: some View {
        HStack(alignment: .top, spacing: Spacing.md) {
            Image(systemName: "checkmark.seal.fill")
                .font(.title3)
                .foregroundStyle(Color.accent)
            Text(message)
                .font(.appBody)
                .foregroundStyle(Color.primary)
                .fixedSize(horizontal: false, vertical: true)
        }
        .appAccentPanel()
    }
}

#Preview {
    ContactTrustBanner(message: AppCopy.trustBanner)
        .padding()
        .appScreenBackground()
}
