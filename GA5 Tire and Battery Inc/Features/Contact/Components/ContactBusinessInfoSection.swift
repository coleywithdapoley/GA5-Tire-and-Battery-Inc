//
//  ContactBusinessInfoSection.swift
//  GA5 Tire and Battery Inc
//

import SwiftUI

struct ContactBusinessInfoSection: View {
    let businessName: String
    let phone: String
    let email: String
    let address: String
    let onCall: () -> Void
    let onEmail: () -> Void
    let onAddress: () -> Void

    var body: some View {
        VStack(alignment: .leading, spacing: Spacing.md) {
            SectionHeader(title: AppCopy.businessInfo, subtitle: businessName)

            ContactDetailRow(
                systemImageName: "phone.fill",
                title: "Phone",
                value: phone,
                action: onCall
            )

            ContactDetailRow(
                systemImageName: "envelope.fill",
                title: "Email",
                value: email,
                action: onEmail
            )

            ContactDetailRow(
                systemImageName: "mappin.and.ellipse",
                title: "Address",
                value: address,
                action: onAddress
            )
        }
    }
}

#Preview {
    ContactBusinessInfoSection(
        businessName: BusinessConfig.displayName,
        phone: BusinessConfig.phone,
        email: BusinessConfig.email,
        address: BusinessConfig.fullAddress,
        onCall: {},
        onEmail: {},
        onAddress: {}
    )
    .padding()
}
